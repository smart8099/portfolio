import { education, skills } from '../data/content';

const About = () => (
  <>
    <section id="education" className="section">
      <div className="wrap">
        <h2 className="section-title">Education</h2>
        <div className="space-y-6">
          {education.map((e) => (
            <div key={e.degree}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{e.degree}</h3>
                <span className="text-sm text-slate-500">{e.period}</span>
              </div>
              <p className="text-slate-600">{e.school}</p>
              <p className="text-sm text-slate-500">{e.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="section-title">Skills</h2>
        <dl className="space-y-3">
          {skills.map((g) => (
            <div key={g.group} className="sm:grid sm:grid-cols-[150px_1fr] sm:gap-4">
              <dt className="font-medium text-slate-900">{g.group}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);

export default About;
