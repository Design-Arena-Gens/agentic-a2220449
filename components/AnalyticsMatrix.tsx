import { AnalyticsLayer, EngagementLoop, ForecastingModel } from "@/lib/types";

interface AnalyticsMatrixProps {
  layers: AnalyticsLayer[];
  loops: EngagementLoop[];
  models: ForecastingModel[];
}

export function AnalyticsMatrix({ layers, loops, models }: AnalyticsMatrixProps) {
  return (
    <div className="wrapper">
      <section className="card">
        <h3>Analytics Operating Stack</h3>
        <div className="analytics-grid">
          {layers.map((layer) => (
            <article key={layer.layer} className="insight-card">
              <p className="subheading">{layer.layer}</p>
              <h4>{layer.purpose}</h4>
              <p>
                <strong>Inputs:</strong> {layer.inputs.join(" ")}
              </p>
              <p>
                <strong>Algorithms:</strong> {layer.algorithms.join(" ")}
              </p>
              <p>
                <strong>Output:</strong> {layer.output}
              </p>
              <p>
                <strong>Decision Hooks:</strong> {layer.decisionHooks.join(" ")}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Engagement & Behavioural Health Loops</h3>
        <div className="grid-list">
          {loops.map((loop) => (
            <article key={loop.trigger} className="impact-card">
              <h4>{loop.trigger}</h4>
              <p>
                <strong>Timing:</strong> {loop.when}
              </p>
              <p>
                <strong>Content:</strong> {loop.content}
              </p>
              <p>
                <strong>Behaviour Target:</strong> {loop.behaviourTarget}
              </p>
              <p>
                <strong>Success Metric:</strong> {loop.successMetric}
              </p>
              <p>
                <strong>Safeguards:</strong> {loop.safeguards.join(" ")}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Predictive & Prescriptive Models</h3>
        <div className="grid-list">
          {models.map((model) => (
            <article key={model.name} className="insight-card">
              <h4>{model.name}</h4>
              <p>
                <strong>Objective:</strong> {model.predictionObjective}
              </p>
              <p>
                <strong>Features:</strong> {model.features.join(" ")}
              </p>
              <p>
                <strong>Modelling Approach:</strong> {model.modellingApproach}
              </p>
              <p>
                <strong>Intervention Strategy:</strong> {model.interventionStrategy}
              </p>
              <p>
                <strong>Telemetry:</strong> {model.telemetry.join(" ")}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
