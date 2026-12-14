import { useState } from 'react'
import type { Project } from '@/lib/data'

function Diagram({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 100 84" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1">
      {stage === 0 &&
        [0, 1, 2, 3].map(i => (
          <path
            key={i}
            transform={`translate(0 ${i * 9})`}
            d="M50 10 90 30 50 50 10 30Z"
            opacity={1 - i * 0.16}
          />
        ))}
      {stage === 1 && (
        <>
          {[16, 38, 60].map(y =>
            [9, 25, 41, 57, 73].map(z => (
              <path key={y + '-' + z} d={`M14 ${y + 4} 50 ${z} 86 ${y + 4}`} opacity=".55" />
            ))
          )}
          {[14, 50, 86].map(x =>
            (x === 50 ? [9, 25, 41, 57, 73] : [20, 42, 64]).map(y => (
              <circle key={x + '-' + y} cx={x} cy={y} r="3" fill="currentColor" />
            ))
          )}
        </>
      )}
      {stage === 2 &&
        Array.from({ length: 21 }, (_, i) => {
          const h = 4 + Math.abs(Math.sin(i * 0.58) * Math.sin(i * 0.16)) * 31
          return <path key={i} d={`M${10 + 4 * i} ${42 - h}v${2 * h}`} strokeWidth="2" />
        })}
    </svg>
  )
}

export default function ProjectFlow({ stages }: { stages: Project['stages'] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="flow">
      <div className="flow-steps" role="group" aria-label="Explore how it works">
        {stages.map(([title], i) => (
          <button key={title} aria-pressed={active === i} onClick={() => setActive(i)}>
            <Diagram stage={i} />
            {title}
          </button>
        ))}
      </div>
      <p key={active} aria-live="polite">
        {stages[active][1]}
      </p>
    </div>
  )
}
