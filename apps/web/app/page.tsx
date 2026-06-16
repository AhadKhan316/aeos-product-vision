import Link from "next/link";
import {
  customerSegments,
  pricingTiers,
  productModules,
  roadmapPhases,
  techStack,
} from "@aeos/contracts";

const highlightedModules = productModules.slice(0, 6);

export default function HomePage() {
  return (
    <main className="marketing-shell">
      <section className="hero-panel">
        <div className="eyebrow">AEOS product setup</div>
        <div className="hero-grid">
          <div>
            <h1>All-in-one event, community, CRM and AI automation platform.</h1>
            <p className="hero-copy">
              This Next.js workspace is the founder-facing front door for the full
              AEOS system. It is designed to sit on top of a NestJS API, Prisma
              data layer and Expo mobile app without forcing separate product silos.
            </p>
            <div className="hero-actions">
              <Link href="/platform" className="button button-solid">
                Open product workspace
              </Link>
              <a href="#modules" className="button button-outline">
                Review module map
              </a>
            </div>
            <div className="stat-row">
              <article>
                <strong>13</strong>
                <span>product modules mapped</span>
              </article>
              <article>
                <strong>4</strong>
                <span>delivery phases</span>
              </article>
              <article>
                <strong>1</strong>
                <span>shared operating system</span>
              </article>
            </div>
          </div>
          <div className="hero-card">
            <h2>Tenant-ready from day one</h2>
            <ul>
              <li>Organizations choose their own workflow mix.</li>
              <li>Every attendee can become a lead, member, donor or juror.</li>
              <li>AI assistant sits on top of real platform data, not isolated chat.</li>
              <li>Web and mobile share the same domain language and roadmap.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="section-copy">
          <span className="eyebrow">Target customers</span>
          <h2>Built for the organizations you listed, not just generic event startups.</h2>
        </div>
        <div className="chip-grid">
          {customerSegments.map((segment) => (
            <span key={segment.slug} className="chip">
              {segment.label}
            </span>
          ))}
        </div>
      </section>

      <section className="section-band" id="modules">
        <div className="section-copy">
          <span className="eyebrow">Module blueprint</span>
          <h2>Initial platform surfaces are already mapped into implementation tracks.</h2>
        </div>
        <div className="module-grid">
          {highlightedModules.map((module) => (
            <article key={module.slug} className="module-card">
              <div className="module-top">
                <span>{module.phase}</span>
                <strong>{module.title}</strong>
              </div>
              <p>{module.summary}</p>
              <ul>
                {module.capabilities.slice(0, 3).map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band split-band">
        <div>
          <span className="eyebrow">Recommended stack</span>
          <h2>The exact stack you approved is wired into the repo layout.</h2>
        </div>
        <div className="stack-grid">
          {techStack.map((item) => (
            <article key={item.layer} className="stack-card">
              <strong>{item.layer}</strong>
              <p>{item.choice}</p>
              <span>{item.why}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band split-band">
        <div>
          <span className="eyebrow">Roadmap</span>
          <h2>Build the core wedge first, then expand with higher-margin AI layers.</h2>
        </div>
        <div className="timeline">
          {roadmapPhases.map((phase) => (
            <article key={phase.title} className="timeline-card">
              <span>{phase.window}</span>
              <strong>{phase.title}</strong>
              <p>{phase.goal}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band pricing-grid">
        {pricingTiers.map((tier) => (
          <article key={tier.name} className="pricing-card">
            <span className="eyebrow">{tier.name}</span>
            <h3>{tier.price}</h3>
            <p>{tier.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

