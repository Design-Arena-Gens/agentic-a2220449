import { JourneyStage } from "@/lib/types";

interface JourneyMapProps {
  stages: JourneyStage[];
}

export function JourneyMap({ stages }: JourneyMapProps) {
  return (
    <div className="journey-map">
      {stages.map((stage) => (
        <article key={stage.id} className="journey-step">
          <header>
            <p className="subheading">{stage.moment}</p>
            <h3>{stage.stage}</h3>
          </header>
          <div className="two-column">
            <div>
              <h4>Actions & Needs</h4>
              <ul>
                {stage.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Touchpoints</h4>
              <ul>
                {stage.touchpoints.map((touchpoint) => (
                  <li key={touchpoint}>{touchpoint}</li>
                ))}
              </ul>
            </div>
          </div>
          <p>
            <strong>Emotional State:</strong> {stage.emotionalState}
          </p>
          <div className="two-column">
            <div>
              <h4>Opportunities</h4>
              <ul>
                {stage.opportunities.map((opportunity) => (
                  <li key={opportunity}>{opportunity}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Success Metrics</h4>
              <ul>
                {stage.successMetrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
