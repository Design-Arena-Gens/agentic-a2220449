import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { PersonaGrid } from "@/components/PersonaGrid";
import { JourneyMap } from "@/components/JourneyMap";
import { MockupPanel } from "@/components/MockupPanel";
import { DataModelMatrix } from "@/components/DataModelMatrix";
import { AnalyticsMatrix } from "@/components/AnalyticsMatrix";
import { personas } from "@/data/personas";
import { journeyStages } from "@/data/journeys";
import { dataModels } from "@/data/dataModels";
import { analyticsLayers, engagementLoops, forecastingModels } from "@/data/analytics";
import { experiencePrinciples, productPillars } from "@/data/principles";

const roadmap = [
  {
    phase: "Phase 0 — Clinical Advisory & Data Safety",
    focus:
      "Form clinical council, validate evidence base, establish data governance (HIPAA/GDPR), and integrate ethical AI review."
  },
  {
    phase: "Phase 1 — Core Logging & Insights (Months 0-3)",
    focus:
      "Ship cross-platform episode logging, context snapshots, baseline analytics, and shareable clinician report exports."
  },
  {
    phase: "Phase 2 — Predictive Layer & Engagement (Months 3-6)",
    focus:
      "Deploy prodrome risk alerts, adaptive coaching loops, and initial reinforcement learning for personalised content cadence."
  },
  {
    phase: "Phase 3 — Care Team Collaboration (Months 6-9)",
    focus:
      "Enable caregiver access, secure messaging, clinician dashboards, and FHIR-based EHR integrations."
  },
  {
    phase: "Phase 4 — Research & Continuous Optimisation",
    focus:
      "Launch opt-in research studies, aggregated insights for population health, and iterative algorithm governance."
  }
];

const keyMetrics = [
  {
    category: "Engagement & Retention",
    metrics: ["D30 retention ≥55%", "Daily active check-in rate ≥65%", "Average weekly active minutes ≥12"]
  },
  {
    category: "Clinical Impact",
    metrics: ["Reduction in high-severity days ≥25% by month 3", "Medication adherence uplift ≥18%", "Emergency visits ↓"]
  },
  {
    category: "Predictive Accuracy",
    metrics: ["Risk alert precision ≥72%", "False positive streak <2 days", "User trust score ≥4.5/5 for alerts"]
  },
  {
    category: "Collaboration",
    metrics: ["Clinician report share rate ≥40%", "Caregiver invitations per user ≥1.2", "Provider satisfaction ≥4/5"]
  }
];

export default function Home() {
  return (
    <main className="wrapper">
      <Hero />

      <Section title="Product Vision & Value Proposition" eyebrow="North Star" anchor="vision">
        <div className="two-column">
          <p>
            Migraine-Map is a precision behavioural health companion for iOS and Android, blending structured episode
            logging with predictive analytics and empathetic coaching. The app serves as a daily co-pilot that learns
            each individial&rsquo;s migraine phenotype, surfaces high-signal triggers, and closes the loop with
            clinician-ready insights. Our differentiator: a harmonised data fabric that fuses subjective experience,
            objective biometrics, and contextual signals into actionable stories.
          </p>
          <div className="grid-list">
            {productPillars.map((pillar) => (
              <div key={pillar.label} className="grid-list-item">
                <span>✨</span>
                <div>
                  <strong>{pillar.label}</strong>
                  <p>{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Experience Principles" eyebrow="Design Guardrails" anchor="principles">
        <div className="grid-list">
          {experiencePrinciples.map((principle) => (
            <article key={principle.title} className="impact-card">
              <h4>{principle.title}</h4>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Primary Personas" eyebrow="Human-Centred Segmentation" anchor="personas">
        <PersonaGrid personas={personas} />
      </Section>

      <Section title="End-to-End Journeys" eyebrow="Service Blueprint" anchor="journeys">
        <JourneyMap stages={journeyStages} />
      </Section>

      <Section title="Hero Interface Concepts" eyebrow="Cross-Platform Mockups" anchor="interface">
        <p>
          High-contrast, gesture-friendly screens demonstrate the range of contexts: predictive risk companion, dark
          mode hands-free episode logging, and clinician report storytelling. The aesthetic keeps cognitive load low
          while emphasising trust and precision.
        </p>
        <MockupPanel />
      </Section>

      <Section title="Data Architecture & Models" eyebrow="Analytics-Ready Schema" anchor="data-model">
        <p>
          Each entity balances clinical rigour with behaviour science nuance. The schema anticipates passive sensing,
          manual entries, and collaborative touchpoints, supporting downstream analytics and regulatory compliance.
        </p>
        <DataModelMatrix models={dataModels} />
      </Section>

      <Section title="Analytics, Forecasting & Engagement" eyebrow="Intelligence Stack" anchor="analytics">
        <AnalyticsMatrix layers={analyticsLayers} loops={engagementLoops} models={forecastingModels} />
      </Section>

      <Section title="Roadmap & Success Metrics" eyebrow="Outcomes-Driven Delivery" anchor="roadmap">
        <div className="two-column">
          <div className="grid-list">
            {roadmap.map((item) => (
              <article key={item.phase} className="insight-card">
                <h4>{item.phase}</h4>
                <p>{item.focus}</p>
              </article>
            ))}
          </div>
          <div className="grid-list">
            {keyMetrics.map((group) => (
              <article key={group.category} className="impact-card">
                <h4>{group.category}</h4>
                <ul>
                  {group.metrics.map((metric) => (
                    <li key={metric}>{metric}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <div className="cta-banner">
        <h3>Ready for Vercel deployment</h3>
        <p>
          This concept dossier packages the UX strategy, data scaffolding, analytics roadmap, and engagement mechanics
          for Migraine-Map. Deploy to share with stakeholders, clinicians, and potential research partners.
        </p>
      </div>
    </main>
  );
}
