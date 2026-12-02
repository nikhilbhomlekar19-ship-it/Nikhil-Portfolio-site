import type { FlowStep } from '../types'

interface Props {
  steps: FlowStep[]
  variant?: 'horizontal' | 'vertical'
  label: string
}

/** Ordered data-flow diagram built from plain HTML so it stays accessible and responsive. */
export default function Flow({ steps, variant = 'horizontal', label }: Props) {
  return (
    <ol className={`flow flow--${variant}`} aria-label={label}>
      {steps.map((step) => (
        <li key={step.label} className={step.planned ? 'flow__step is-planned' : 'flow__step'}>
          <span className="flow__label">{step.label}</span>
          {step.detail && <span className="flow__detail">{step.detail}</span>}
          {step.planned && <span className="flow__planned">Planned</span>}
        </li>
      ))}
    </ol>
  )
}
