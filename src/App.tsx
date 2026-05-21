import './App.css'

const alerts = [
  { label: 'Duplicate subscription', value: '$38', detail: 'Two design tools billed this week', tag: 'Cancel one' },
  { label: 'Price increase', value: '+18%', detail: 'Cloud storage plan changed silently', tag: 'Negotiate' },
  { label: 'Cash runway', value: '23d', detail: 'Safe if 3 actions are completed', tag: 'Improve' },
]

const actions = [
  ['Cancel forgotten trials', '$64/mo saved', '2 subscriptions inactive for 45+ days'],
  ['Move bills before payday', 'Avoid overdraft', 'Rent and insurance collide with low-balance window'],
  ['Switch grocery pattern', '$118/mo saved', 'Recurring basket has cheaper local alternatives'],
  ['Pause low-use SaaS', '$29/mo saved', 'Used 1 time in the last 30 days'],
]

const ledger = [
  ['Netflix', 'Entertainment', '$15.49', 'keep'],
  ['Figma', 'Design', '$15.00', 'review'],
  ['CloudBox', 'Storage', '$24.99', 'rising'],
  ['GymFlex', 'Health', '$39.00', 'unused'],
]

function App() {
  return (
    <main>
      <nav className="nav">
        <div className="logo"><span>PL</span>PulseLedger</div>
        <div className="navLinks"><a>Overview</a><a>Subscriptions</a><a>Forecast</a><button>Connect bank</button></div>
      </nav>

      <section className="hero">
        <div className="copy">
          <p className="eyebrow">AI finance copilot for everyday cashflow</p>
          <h1>Find hidden money leaks before they drain your month.</h1>
          <p className="lead">PulseLedger watches recurring bills, subscriptions, price changes, unused services, and low-balance windows, then gives simple actions that protect your cash.</p>
          <div className="cta"><button>Scan my spending</button><a>View sample report →</a></div>
        </div>
        <div className="card heroCard">
          <div className="cardTop"><span>Monthly savings detected</span><b>Live scan</b></div>
          <div className="amount">$246</div>
          <div className="curve"><i/><i/><i/></div>
          <div className="miniGrid">
            <div><span>Runway</span><b>23 days</b></div>
            <div><span>Leaks</span><b>7 found</b></div>
            <div><span>Risk</span><b>Medium</b></div>
          </div>
        </div>
      </section>

      <section className="alerts">
        {alerts.map(alert => <article className="alert" key={alert.label}>
          <p>{alert.label}</p><h3>{alert.value}</h3><span>{alert.detail}</span><button>{alert.tag}</button>
        </article>)}
      </section>

      <section className="workspace">
        <div className="card actionPanel">
          <p className="eyebrow">Next best actions</p>
          <h2>Not another chart. A clear money to-do list.</h2>
          <div className="actions">
            {actions.map(([title, impact, detail]) => <div className="action" key={title}>
              <div><h3>{title}</h3><p>{detail}</p></div><strong>{impact}</strong>
            </div>)}
          </div>
        </div>
        <div className="card ledgerPanel">
          <p className="eyebrow">Subscription radar</p>
          <h2>Every recurring charge, explained.</h2>
          <div className="ledger">
            {ledger.map(([name, category, price, status]) => <div className="row" key={name}>
              <b>{name}</b><span>{category}</span><strong>{price}</strong><em className={status}>{status}</em>
            </div>)}
          </div>
        </div>
      </section>

      <section className="dark">
        <div>
          <p className="eyebrow">Built for real people</p>
          <h2>Plain-language finance help without spreadsheets.</h2>
          <p>PulseLedger focuses on decisions: what to cancel, what to renegotiate, what bill to move, and what risk to fix first.</p>
        </div>
        <div className="stat"><b>4-step AI loop</b><span>Detect → Explain → Recommend → Verify savings</span></div>
      </section>
    </main>
  )
}

export default App
