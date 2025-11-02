export function Hero() {
  return (
    <header className="card wrapper" style={{ textAlign: "left", gap: "1.5rem" }}>
      <div>
        <p className="subheading">Migraine-Map</p>
        <h1 className="section-title" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
          Behavioural health intelligence for migraine warriors and care teams.
        </h1>
        <p style={{ maxWidth: "720px", fontSize: "1.05rem", color: "#1e293b" }}>
          A full-stack blueprint for a cross-platform companion delivering high-fidelity episode logging, context-aware
          analytics, and therapeutic engagement loops. Designed to help individuals anticipate triggers, clinicians see
          the full picture, and caregivers coordinate with confidence.
        </p>
      </div>
      <div className="tag-cloud" aria-label="Core value pillars">
        {["Precision insights", "Adaptive behaviour change", "Clinician-grade reporting", "Inclusive accessibility"].map(
          (tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          )
        )}
      </div>
    </header>
  );
}
