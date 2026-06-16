const squads = [
  {
    name: "Events & Ticketing",
    focus: "Creation, registration, QR tickets, on-site check-in and certificates.",
    status: "In scaffold",
  },
  {
    name: "CRM & Growth",
    focus: "Lead capture, donor scoring, attendee history and smart recommendations.",
    status: "In scaffold",
  },
  {
    name: "AI Automation",
    focus: "WhatsApp assistant, content generation, knowledge base and notifications.",
    status: "In scaffold",
  },
  {
    name: "Membership & Community",
    focus: "Cards, renewals, discussion spaces and multi-organization identity.",
    status: "In scaffold",
  },
];

export default function PlatformPage() {
  return (
    <main className="workspace-shell">
      <header className="workspace-header">
        <div>
          <span className="eyebrow">AEOS workspace preview</span>
          <h1>Founder command center</h1>
        </div>
        <a href="/" className="button button-outline">
          Back to blueprint
        </a>
      </header>

      <section className="workspace-grid">
        <article className="workspace-card workspace-wide">
          <h2>Program health</h2>
          <div className="metric-strip">
            <div>
              <strong>12</strong>
              <span>active organizations</span>
            </div>
            <div>
              <strong>41</strong>
              <span>live events</span>
            </div>
            <div>
              <strong>28k</strong>
              <span>contacts in CRM</span>
            </div>
            <div>
              <strong>8</strong>
              <span>AI automations enabled</span>
            </div>
          </div>
        </article>

        <article className="workspace-card">
          <h2>Immediate implementation wins</h2>
          <ul className="plain-list">
            <li>Single source of truth for org, attendee and event data</li>
            <li>Dedicated API boundaries for each business area</li>
            <li>Mobile shell already aligned with tickets, memberships and assistant use cases</li>
          </ul>
        </article>

        <article className="workspace-card">
          <h2>AI surfaces to wire next</h2>
          <ul className="plain-list">
            <li>WhatsApp registration flows</li>
            <li>Prompt-backed event description generator</li>
            <li>Recommendation engine and donor scoring</li>
          </ul>
        </article>
      </section>

      <section className="workspace-card">
        <h2>Product squads</h2>
        <div className="squad-grid">
          {squads.map((squad) => (
            <article key={squad.name} className="squad-card">
              <span>{squad.status}</span>
              <strong>{squad.name}</strong>
              <p>{squad.focus}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

