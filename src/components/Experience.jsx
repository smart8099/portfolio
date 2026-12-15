import { experience } from '../data/content';

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-8">
        {experience.map((e) => (
          <div key={e.role + e.org}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">{e.role}</h3>
              <span className="text-sm text-slate-500">{e.period}</span>
            </div>
            <p className="text-slate-600">{e.org}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {e.points.map((p) => <li key={p} className="leading-relaxed">{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
