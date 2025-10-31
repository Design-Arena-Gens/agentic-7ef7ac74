const pathways = [
  {
    title: 'Offer microservices online',
    description:
      'Turn skills like writing, design, customer support, or research into paid gigs on platforms such as Upwork, Fiverr, and Contra. Define a clear, fast deliverable and pitch “24-hour turnaround” to win urgent jobs.'
  },
  {
    title: 'Launch paid knowledge sessions',
    description:
      'Host live workshops or Q&A rooms on platforms like Maven, Gumroad Live, or TikTok subscriptions. Promote through relevant communities, promise a single high-value outcome, and record sessions for reuse.'
  },
  {
    title: 'Create digital templates & guides',
    description:
      'Package checklists, Notion dashboards, or Canva templates that solve a narrow problem (e.g., “30-day content calendar”). Share previews on social platforms and sell through marketplaces that handle payments.'
  }
];

const quickWins = [
  {
    title: 'Leverage demand-first validation',
    copy:
      'Use Reddit, Facebook groups, and Product Hunt discussions to see what people urgently need. Offer to solve one request right away—collect testimonials and increase your rate the next time.'
  },
  {
    title: 'Stack distribution channels',
    copy:
      'Every offer should ship with a distribution plan: DM past colleagues, post short-form content, and partner with micro-influencers who need affiliate-ready offers. Velocity comes from consistent reach.'
  },
  {
    title: 'Automate fulfillment early',
    copy:
      'Document deliverables while you work. Use automation tools (Zapier, Make, Typedream) to cut repetitive tasks, letting you handle more clients without extra hours.'
  }
];

const learningTracks = [
  {
    label: 'Coursera Guided Projects',
    url: 'https://www.coursera.org/guided-projects',
    subtitle: 'Two-hour sprints to learn profitable skills fast, with completion certificates.'
  },
  {
    label: 'Beehiiv Creator Monetization',
    url: 'https://www.beehiiv.com/blog/monetize-your-newsletter',
    subtitle: 'Playbooks for launching zero-cost newsletters that convert readers into paying customers.'
  },
  {
    label: 'Copy.ai Prompt Library',
    url: 'https://www.copy.ai/prompt-library',
    subtitle: 'Ready-to-use prompts that help ship marketing content and client deliverables quickly.'
  },
  {
    label: 'Stripe Atlas Founder Guides',
    url: 'https://stripe.com/atlas/guides',
    subtitle: 'Legal and financial walkthroughs to stay compliant while scaling lean online businesses.'
  }
];

export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="badge" aria-hidden>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20v-6" />
            <path d="M6 20V10" />
            <path d="M18 20v-4" />
            <path d="M2 20h20" />
            <path d="M18 10h4" />
            <path d="M2 10h4" />
            <path d="M12 4v2" />
            <path d="M6 6V4" />
            <path d="M18 6V4" />
          </svg>
          Zero-Capital Launchpad
        </div>
        <h1 className="hero__headline">Earn ethically with speed and zero upfront cash.</h1>
        <p className="hero__subtext">
          Build momentum with lean, legal income systems that rely on skill, distribution, and smart
          execution—not risky schemes. Start with offers people already want, validate fast, and reinvest
          in automation.
        </p>
        <div className="hero__cta">
          <a className="primary-btn" href="#pathways">
            Explore Playbooks
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a className="primary-btn" href="#resources" style={{ background: '#0f172a' }}>
            Resource Stack
          </a>
        </div>
      </section>

      <section id="pathways">
        <h2>Three high-velocity income paths</h2>
        <p className="section-lead">
          Focus on legitimate value creation that can be fulfilled within 48 hours. These sprints build
          testimonials, cash flow, and proof you can scale.
        </p>
        <div className="grid grid--cols-3">
          {pathways.map((pathway) => (
            <article key={pathway.title} className="card">
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="execution">
        <h2>Execution tactics that compound</h2>
        <p className="section-lead">
          Ship quickly, document as you go, and let each win unlock a stronger offer. Fast money still
          demands professionalism and compliance.
        </p>
        <div className="grid grid--cols-3 pro-tips">
          {quickWins.map((tip) => (
            <article key={tip.title} className="tip">
              <h3>{tip.title}</h3>
              <p>{tip.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="resources">
        <h2>Learn, validate, and stay compliant</h2>
        <p className="section-lead">
          Skill up with fast learning tracks, stay inside legal guardrails, and use plug-and-play tools to
          monetize your expertise responsibly.
        </p>
        <div className="resources">
          {learningTracks.map((resource) => (
            <a key={resource.label} className="resource" href={resource.url} target="_blank" rel="noreferrer">
              <div>
                <span>{resource.label}</span>
                <p>{resource.subtitle}</p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                style={{ minWidth: 24 }}
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          ))}
        </div>
      </section>

      <p className="footer">
        No shortcuts, no scams. Sustainable income comes from helping real people solve urgent problems.
        Document your wins, invest in repeatable systems, and keep everything transparent for taxes and
        regulations.
      </p>
    </main>
  );
}
