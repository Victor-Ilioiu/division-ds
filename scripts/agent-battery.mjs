#!/usr/bin/env node
// The ARC-style agent battery: eight jobs modelled on zeroheight DS ARC's, plus a screen built from
// the docs, over every component and every token, several samples each, graded by code against the
// manifest. What it asks and how it grades: scripts/lib/agent-battery.mjs.
//
//   node scripts/agent-battery.mjs plan                  the calls and items per job; starts no agent
//   node scripts/agent-battery.mjs run [options]         runs the battery, writes the dated result
//   node scripts/agent-battery.mjs report <result.json>  regrades a saved run and rewrites its .md, with
//        the current graders and the expected answers rebuilt from the current manifest: for a
//        grader fix, not after a docs change (run the battery again for that)
//
// run options:
//   --samples <n>        fresh agents per call (default 3); agreement is measured across them
//   --model <alias|id>   passed to `claude --model` (default sonnet); the id the CLI reports is recorded
//   --concurrency <n>    calls at once (default 6)
//   --calls <ids>        only these calls, comma-separated prefixes (page:button,index:,screen:)
//   --out <dir>          where the result goes (default docs/agent-eval)
//   --claude-cmd <path>  a stand-in for `claude`, for tests (.mjs runs with node)
//
// It runs `claude -p` with no tools, no MCP servers and no settings, in an empty temp folder, so
// the only thing an agent knows about Division DS is the documents in its prompt. That spends the
// signed-in Claude plan and sends the docs to the model: a person decides to run it. Never in verify.
import { spawn, execSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, extname } from 'node:path'
import { parseTasks } from './lib/skill-eval.mjs'
import { buildCalls, gradeRuns, gradingContext, jobSummary, promptFor, reportMarkdown, systemPrompt, JOBS } from './lib/agent-battery.mjs'

const ROOT = resolve(import.meta.dirname, '..')
const read = path => readFileSync(join(ROOT, path), 'utf8')

function options(argv) {
  const out = { samples: 3, model: 'sonnet', concurrency: 6, calls: null, out: 'docs/agent-eval', claudeCmd: null }
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i]
    const value = argv[++i]
    if (flag === '--samples') out.samples = Number(value)
    else if (flag === '--model') out.model = value
    else if (flag === '--concurrency') out.concurrency = Number(value)
    else if (flag === '--calls') out.calls = value.split(',').filter(Boolean)
    else if (flag === '--out') out.out = value
    else if (flag === '--claude-cmd') out.claudeCmd = resolve(value)
    else throw new Error(`Unknown option ${flag}`)
  }
  if (!(out.samples >= 1)) throw new Error('--samples is a number from 1')
  if (!(out.concurrency >= 1)) throw new Error('--concurrency is a number from 1')
  if (!/^[\w.:[\]-]+$/.test(out.model)) throw new Error('--model is a model alias or id')
  return out
}

function load() {
  const manifest = JSON.parse(read('public/manifest/components.json'))
  const tokens = JSON.parse(read('public/manifest/tokens.json'))
  // The screen tasks live in docs/agent-eval/, which the public export leaves out: there, S1 is
  // skipped and the eight lookup jobs still run.
  const tasksFile = join(ROOT, 'docs/agent-eval/tasks.md')
  const tasks = existsSync(tasksFile) ? parseTasks(readFileSync(tasksFile, 'utf8')) : []
  if (!tasks.length) console.error('No docs/agent-eval/tasks.md here, so job S1 (screens) is skipped.')
  return { manifest, tokens, tasks, calls: buildCalls({ manifest, tokens, tasks }) }
}

/** One fresh agent: the prompt on stdin, the JSON result on stdout. */
function runClaude(prompt, { model, claudeCmd, timeoutMs }) {
  const cwd = mkdtempSync(join(tmpdir(), 'ds-battery-'))
  const flags = `-p --output-format json --no-session-persistence --strict-mcp-config --setting-sources "" --disable-slash-commands --model ${model} --system-prompt "${systemPrompt().replace(/"/g, '\\"')}" --tools ""`
  const isScript = claudeCmd && ['.js', '.mjs', '.cjs'].includes(extname(claudeCmd))
  const command = claudeCmd ? (isScript ? `"${process.execPath}" "${claudeCmd}" ${flags}` : `"${claudeCmd}" ${flags}`) : `claude ${flags}`
  const started = Date.now()
  return new Promise(done => {
    const child = spawn(command, { cwd, shell: true, windowsHide: true })
    let stdout = ''
    let stderr = ''
    const timer = setTimeout(() => child.kill(), timeoutMs)
    child.stdout.on('data', chunk => (stdout += chunk))
    child.stderr.on('data', chunk => (stderr += chunk))
    child.on('close', code => {
      clearTimeout(timer)
      rmSync(cwd, { recursive: true, force: true })
      const ms = Date.now() - started
      let json
      try {
        json = JSON.parse(stdout)
      } catch {
        return done({ error: `exit ${code}: ${(stderr || stdout).slice(0, 300)}`, ms })
      }
      if (json.is_error) return done({ error: `claude: ${String(json.result).slice(0, 300)}`, ms })
      done({ text: json.result, model: Object.keys(json.modelUsage ?? {}).join(', ') || model, cost: json.total_cost_usd ?? 0, ms })
    })
    child.stdin.end(prompt, 'utf8')
  })
}

async function pool(jobs, size, work) {
  const out = new Array(jobs.length)
  let next = 0
  let doneCount = 0
  await Promise.all(
    Array.from({ length: Math.min(size, jobs.length) }, async () => {
      while (next < jobs.length) {
        const i = next++
        out[i] = await work(jobs[i])
        doneCount++
        if (doneCount % 10 === 0 || doneCount === jobs.length) process.stderr.write(`  ${doneCount} of ${jobs.length} calls\n`)
      }
    }),
  )
  return out
}

function commit() {
  try {
    return execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim()
  } catch {
    return 'unknown'
  }
}

function cliVersion(claudeCmd) {
  if (claudeCmd) return 'stand-in'
  try {
    return execSync('claude --version', { shell: true }).toString().trim().split(' ')[0]
  } catch {
    return 'unknown'
  }
}

function writeResult(outDir, result, manifest, tokens) {
  const context = gradingContext(manifest, tokens)
  const rows = gradeRuns(result.calls, result.results, context)
  const base = join(outDir, `arc-battery-${result.meta.date}`)
  // The raw replies and the questions with their expected answers, one per line; the graded rows
  // are left out, since `report` rebuilds them and the .md shows them.
  const { meta, calls, results } = result
  const lines = [`"meta": ${JSON.stringify(meta)}`, `"calls": [\n${calls.map(c => JSON.stringify(c)).join(',\n')}\n]`, `"results": [\n${results.map(r => JSON.stringify(r)).join(',\n')}\n]`]
  writeFileSync(`${base}.json`, `{\n${lines.join(',\n')}\n}\n`)
  writeFileSync(`${base}.md`, reportMarkdown(rows, result.meta) + '\n')
  return { rows, base }
}

const [command, ...rest] = process.argv.slice(2)
if (command === 'plan') {
  const { calls } = load()
  const items = calls.flatMap(call => call.items)
  console.log(`${calls.length} calls per sample (${['page', 'index', 'tokens', 'screen'].map(k => `${calls.filter(c => c.kind === k).length} ${k}`).join(', ')}).`)
  for (const job of Object.keys(JOBS)) console.log(`  ${job}  ${String(items.filter(i => i.job === job).length).padStart(4)} items  ${JOBS[job]}`)
} else if (command === 'run') {
  const opts = options(rest)
  const { manifest, tokens, calls: all } = load()
  const calls = opts.calls ? all.filter(call => opts.calls.some(prefix => call.id.startsWith(prefix))) : all
  if (!calls.length) throw new Error('--calls matched no call; `plan` lists them')
  console.error(`Running ${calls.length} calls x ${opts.samples} samples with ${opts.model}. This uses the signed-in Claude plan and sends the generated docs to the model.`)
  const jobs = calls.flatMap(call => Array.from({ length: opts.samples }, (_, sample) => ({ call, sample })))
  const started = Date.now()
  const results = await pool(jobs, opts.concurrency, async ({ call, sample }) => {
    const prompt = promptFor(call, call.context.map(path => ({ path, text: read(join('public', path)) })))
    const timeoutMs = call.kind === 'screen' ? 10 * 60_000 : 4 * 60_000
    let run = await runClaude(prompt, { ...opts, timeoutMs })
    if (run.error) run = await runClaude(prompt, { ...opts, timeoutMs })
    return { call: call.id, sample, ...run }
  })
  const models = [...new Set(results.map(r => r.model).filter(Boolean))]
  // The release the docs belong to (src/version.ts); package.json stays 0.0.0 in this repository.
  const version = read('src/version.ts').match(/DS_VERSION\s*=\s*'([^']+)'/)?.[1] ?? 'unknown'
  const meta = {
    date: new Date().toISOString().slice(0, 10),
    model: models.join(', ') || opts.model,
    cli: cliVersion(opts.claudeCmd),
    commit: commit(),
    version,
    samples: opts.samples,
    calls: calls.length,
    components: manifest.components.length,
    cost: results.reduce((a, r) => a + (r.cost ?? 0), 0),
    seconds: (Date.now() - started) / 1000,
    partial: Boolean(opts.calls),
  }
  const outDir = resolve(ROOT, opts.out)
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true })
  const { rows, base } = writeResult(outDir, { meta, calls, results }, manifest, tokens)
  for (const s of jobSummary(rows)) if (s.items) console.log(`${s.job}  ${s.all}/${s.items} passed every sample, ${s.none} failed every sample, agreement ${Math.round(s.agreement * 100)}%`)
  const errors = results.filter(r => r.error).length
  console.log(`Wrote ${base}.md and .json${errors ? ` (${errors} calls failed to run; they count as failed answers)` : ''}.`)
} else if (command === 'report') {
  const file = resolve(rest[0] ?? '')
  const saved = JSON.parse(readFileSync(file, 'utf8'))
  const { manifest, tokens, calls } = load()
  const ran = new Set(saved.calls.map(call => call.id))
  const { base } = writeResult(resolve(file, '..'), { ...saved, calls: calls.filter(call => ran.has(call.id)) }, manifest, tokens)
  console.log(`Regraded; wrote ${base}.md and .json.`)
} else {
  console.error('Usage: node scripts/agent-battery.mjs plan | run [--samples n] [--model m] [--concurrency n] [--calls ids] [--out dir] | report <result.json>')
  process.exit(2)
}
