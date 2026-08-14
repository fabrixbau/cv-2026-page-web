export function FlowDiagram({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="flow" role="img" aria-label={`${label}: ${steps.join(" to ")}`}>
      {steps.map((step, index) => (
        <div className="flow-step-wrap" key={step}>
          <span className="flow-step">{step}</span>
          {index < steps.length - 1 && <span className="flow-line" aria-hidden="true"><i /></span>}
        </div>
      ))}
    </div>
  );
}
