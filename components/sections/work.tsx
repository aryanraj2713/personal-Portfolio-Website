import FadeIn from '@/components/fade-in'
import { experience } from '@/lib/data'

export default function Work() {
  return (
    <FadeIn as="section" className="py-16 border-t b-subtle">
      <div id="work">
        <h2 className="section-title mb-8">Work</h2>
        <div className="divide-y b-muted">
          {experience.map(exp => (
            <div key={`${exp.company}-${exp.period}`} className="py-8 first:pt-0 last:pb-0 b-muted">
              <div className="w-full text-left">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold t-primary hover:underline"
                    >
                      {exp.company} ↗
                    </a>
                    <span className="t-muted mx-2">·</span>
                    <span className="text-sm t-secondary">{exp.title}</span>
                  </div>
                  <span className="text-xs t-muted shrink-0">{exp.period}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs t-muted">{exp.location}</span>
                </div>
              </div>

              <ul className="work-points">
                {exp.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </FadeIn>
  )
}
