import { Persona } from "@/lib/types";

interface PersonaGridProps {
  personas: Persona[];
}

export function PersonaGrid({ personas }: PersonaGridProps) {
  return (
    <div className="persona-grid">
      {personas.map((persona) => (
        <article key={persona.id} className="persona-card">
          <div>
            <p className="pill">{persona.occupation}</p>
            <h3>
              {persona.name}, {persona.age}
            </h3>
            <p>{persona.conditionProfile}</p>
          </div>

          <div>
            <h4>Digital Behaviours</h4>
            <ul>
              {persona.digitalBehaviours.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Goals</h4>
            <ul>
              {persona.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Barriers</h4>
            <ul>
              {persona.barriers.map((barrier) => (
                <li key={barrier}>{barrier}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Motivational Drivers</h4>
            <ul>
              {persona.motivationalDrivers.map((driver) => (
                <li key={driver}>{driver}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
