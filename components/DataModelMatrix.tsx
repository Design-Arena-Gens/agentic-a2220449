import { DataModel } from "@/lib/types";

interface DataModelMatrixProps {
  models: DataModel[];
}

export function DataModelMatrix({ models }: DataModelMatrixProps) {
  return (
    <div className="wrapper">
      {models.map((model) => (
        <article key={model.entity} className="data-model">
          <header>
            <p className="subheading">{model.entity}</p>
            <h3>{model.description}</h3>
          </header>
          <div className="two-column">
            <div>
              <h4>Attributes</h4>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {model.attributes.map((attribute) => (
                    <tr key={attribute.name}>
                      <td>{attribute.name}</td>
                      <td>{attribute.type}</td>
                      <td>
                        {attribute.description}
                        {attribute.pii ? (
                          <span>
                            {" "}
                            • <strong>PII</strong>{" "}
                            {attribute.piiJustification ? `(${attribute.piiJustification})` : ""}
                          </span>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {model.relationships?.length ? (
              <div>
                <h4>Key Relationships</h4>
                <ul>
                  {model.relationships.map((relationship, index) => (
                    <li key={`${model.entity}-${relationship.with}-${index}`}>
                      <strong>{relationship.type}</strong> with <strong>{relationship.with}</strong> —{" "}
                      {relationship.description}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
