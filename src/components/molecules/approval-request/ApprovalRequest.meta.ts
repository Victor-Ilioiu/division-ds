import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ApprovalRequest',
  title: 'Approval request',
  aliases: ['Approval prompt', 'Tool approval'],
  tier: 'molecules',
  slug: 'approval-request',
  summary:
    "A pause before an action that changes something in the real world (a side effect). It shows a preview of exactly what will happen, Approve and Reject buttons, and then a status line that takes keyboard focus.",
  whenToUse: [
    {
      level: 'should',
      statement: 'An assistant is about to send, change or spend something outside the conversation and needs a yes first.',
    },
    { level: 'should', statement: 'The person has to see exactly what the assistant will do before it does it.' },
    {
      level: 'should-not',
      statement: 'Confirming a destructive action on an ordinary screen.',
      alternatives: [
        { to: 'AlertDialog', note: 'a person, not an assistant, starts the action on an ordinary screen.' },
      ],
    },
  ],
  alternatives: [
    { to: 'ToolCall', note: 'the assistant has already run the tool and only shows what it did.' },
  ],
  requires: ['A parent that holds the state and sets it to approved or rejected in onApprove and onReject.'],
  anatomy: [
    { part: 'Section', description: "Named by the title. Outlined in the signal colour while pending, and a thin line once it's decided." },
    { part: 'Label', description: '"Needs your approval" with a shield icon while pending, then "Approval".' },
    { part: 'Title', description: 'The action as a question: "Send this order to Arad depot?"' },
    { part: 'Preview', description: 'Exactly what will happen, beside a thin line.' },
    { part: 'Actions', description: "Approve and Reject, both secondary buttons: a thread repeats the request and a page has at most one primary button. Neither has focus when the request appears." },
    { part: 'Status line', description: 'Takes the place of the buttons: "Approved by you" or "Rejected". It has tabIndex -1 so it can receive focus from code, and focus moves here when the decision was made here.' },
  ],
  props: [
    { name: 'title', type: 'string', description: 'Required. The action as a question. It also names the section.' },
    { name: 'state', type: "'pending' | 'approved' | 'rejected'", description: 'Required. Pending shows the buttons; approved or rejected shows the status line.' },
    { name: 'onApprove', type: '() => void', description: 'Required. Run the action, then set state to approved.' },
    { name: 'onReject', type: '() => void', description: 'Required. Set state to rejected. Nothing else happens.' },
    { name: 'approveLabel', type: 'string', default: "'Approve'", description: 'The approve button. Say the action, like "Send".' },
    { name: 'rejectLabel', type: 'string', default: "'Reject'", description: 'The reject button, like "Don\'t send".' },
    { name: 'approvedLabel', type: 'string', default: "'Approved by you'", description: 'The status line once approved.' },
    { name: 'rejectedLabel', type: 'string', default: "'Rejected'", description: 'The status line once rejected.' },
    { name: 'className', type: 'string', description: 'Goes on the section.' },
  ],
  traits: [
    {
      id: 'state',
      traitType: 'state',
      kind: 'enum',
      description: 'Where the decision stands. The parent sets it: approved in onApprove after the action runs, rejected in onReject.',
      values: [
        {
          id: 'pending',
          description:
            'Waiting for the person: a signal-coloured outline, the "Needs your approval" label, and the Approve and Reject buttons.',
        },
        {
          id: 'approved',
          description: 'The person said yes and the action ran: the buttons give way to the approved status line, which takes focus.',
        },
        {
          id: 'rejected',
          description: 'The person said no and nothing happened: the buttons give way to the rejected status line, which takes focus.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through any link in the preview, then to Approve, then to Reject. Neither button takes focus by itself when the request appears. Once the request is resolved the buttons are gone, and the status line that replaces them is not a Tab stop.' },
    { key: 'Enter', does: 'On Approve or Reject: runs onApprove or onReject as the key goes down. When the parent then sets state, the buttons give way to the status line ("Approved by you" or "Rejected") and focus moves to that line, so it never drops to the page. If focus has moved somewhere else meanwhile, it stays there.' },
    { key: 'Space', does: 'On Approve or Reject: the same result as Enter, run when the key is released. Focus then moves to the status line once the parent sets state.' },
  ],
  rules: [
    {
      id: 'ask-before-outside-actions',
      level: 'must',
      statement:
        'Ask before every action that reaches outside the conversation: a message sent, a record changed, money spent.',
    },
    {
      id: 'buttons-name-the-action',
      level: 'should',
      statement: 'Name the buttons for the action ("Send", "Don\'t send") when the title alone leaves any doubt.',
    },
    {
      id: 'no-summarised-preview',
      level: 'must-not',
      statement:
        'Summarise the preview, because a person can only approve what they can see; show the email, the change, the amount.',
      example: {
        wrong: '<ApprovalRequest title="Send the email?" ...>An email to the depot lead.</ApprovalRequest>',
        right: '<ApprovalRequest title="Send this email to Ilse Varga?" ...><p>Subject: Thursday pickup</p><p>Hi Ilse, ...</p></ApprovalRequest>',
      },
    },
    {
      id: 'no-removal-once-decided',
      level: 'must-not',
      statement:
        "Remove the request from the page once it's decided, because that drops focus back to the page and wipes the record of what was agreed; pass `state` and the component swaps its own buttons for a status line.",
      example: {
        wrong: '{state === "pending" && <ApprovalRequest ... />}',
        right: '<ApprovalRequest state={state} ... />',
      },
    },
    {
      id: 'no-action-before-approve',
      level: 'must-not',
      statement: 'Run the action before `onApprove`, because the preview is a promise of what will happen, not a report.',
    },
    {
      id: 'no-focus-on-approve',
      level: 'must-not',
      statement:
        'Focus the Approve button when the request appears, because someone in the middle of typing would approve it with their next Enter.',
    },
  ],
}
