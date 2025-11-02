export function MockupPanel() {
  return (
    <div className="mockup-canvas">
      <article className="mockup-screen">
        <header className="mockup-heading">Migraine-Map — iOS Risk Companion</header>
        <div className="mockup-cell">
          <span>Prodrome Risk</span>
          <span>High · 73%</span>
        </div>
        <div className="mockup-cell">
          <span>Top Signals</span>
          <span>Sleep debt · HRV drop</span>
        </div>
        <div className="mockup-cell">
          <span>Act Now</span>
          <span>Hydrate · Screen break</span>
        </div>
        <div className="mockup-cell">
          <span>Med Reminder</span>
          <span>Frovatriptan in 45m</span>
        </div>
      </article>

      <article className="mockup-screen" aria-label="Episode logging mockup">
        <header className="mockup-heading">Episode Log — Dark Calm Mode</header>
        <div className="mockup-cell">
          <span>Start</span>
          <span>10:42 AM · Aura</span>
        </div>
        <div className="mockup-cell">
          <span>Intensity</span>
          <span>7 / 10</span>
        </div>
        <div className="mockup-cell">
          <span>Pain Map</span>
          <span>Frontal · Occipital</span>
        </div>
        <div className="mockup-cell">
          <span>Relief Check</span>
          <span>Pending</span>
        </div>
      </article>

      <article className="mockup-screen">
        <header className="mockup-heading">Clinician Report · Monthly</header>
        <div className="mockup-cell">
          <span>Frequency</span>
          <span>↓ 22%</span>
        </div>
        <div className="mockup-cell">
          <span>Top Triggers</span>
          <span>Stress + Sleep debt</span>
        </div>
        <div className="mockup-cell">
          <span>Effective</span>
          <span>Naproxen + Rest</span>
        </div>
        <div className="mockup-cell">
          <span>Next Action</span>
          <span>Adjust magnesium</span>
        </div>
      </article>
    </div>
  );
}
