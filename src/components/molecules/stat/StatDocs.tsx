import { useState } from 'react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { meta } from './Stat.meta'
import { Example } from '../../docs/Example'
import { Button } from '../../atoms'
import { Stat } from './Stat'

/** A value that changes in place: each new value switches in, the first render does not. */
function ChangingStat() {
  const [count, setCount] = useState(18)
  return (
    <div className="flex flex-col items-start gap-3">
      <Stat label="Kits dispatched" value={count} />
      <Button variant="secondary" size="sm" onClick={() => setCount(n => n + 1)}>
        Dispatch one
      </Button>
    </div>
  )
}

export function StatDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="A row of stats">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full">
          <Stat
            label="Kits dispatched"
            value={18}
            padTo={3}
            delta={{ value: '12%', direction: 'up', sentiment: 'positive', period: 'last week' }}
          />
          <Stat
            label="Failed syncs"
            value={3}
            delta={{ value: '40%', direction: 'down', sentiment: 'positive', period: 'last week' }}
          />
          <Stat
            label="Depots offline"
            value={2}
            delta={{ value: '1', direction: 'up', sentiment: 'negative', period: 'last week' }}
          />
          <Stat label="Payload" value={24} unit="kg" />
        </div>
      </Example>

      <Example caption="Without a delta">
        <div className="max-w-[10rem] w-full">
          <Stat label="Kits dispatched" value={18} padTo={3} />
        </div>
      </Example>

      <Example caption="Your own number format: 1.234,5">
        <div className="max-w-[10rem] w-full">
          <Stat label="Revenue" value={1234.5} formatNumber={n => n.toLocaleString('de-DE')} />
        </div>
      </Example>

      <Example caption="A changed value switches in, in three opacity steps">
        <ChangingStat />
      </Example>

      <Example caption="KPI tiles: compact, with one accent tile for the figure to act on">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
          <Stat variant="kpi" accent label="Open orders" value={42} />
          <Stat variant="kpi" label="Shipped today" value={128} />
          <Stat variant="kpi" label="Returns" value={3} />
          <Stat variant="kpi" label="Stock value" value="€18.4k" />
        </div>
      </Example>
    </ComponentDocs>
  )
}
