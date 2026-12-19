import { flagship, interests, pipeline, publications, researchProjects } from '../data/content';

const ProjectList = ({ items }) => (
  <div className="mt-4 space-y-6">
    {items.map((r) => (
      <div key={r.title}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-medium text-slate-900">
            {r.title}
            {r.github && (
              <a href={r.github} target="_blank" rel="noopener noreferrer" className="link ml-2 text-sm font-normal">
                code ↗
              </a>
            )}
          </h4>
          <span className="text-sm text-slate-500">{[r.with && `with ${r.with}`, r.course, r.period].filter(Boolean).join(' · ')}</span>
        </div>
        <p className="mt-1 leading-relaxed">{r.summary}</p>
        <p className="mt-1 text-sm text-slate-600">
          <span className="font-medium">Results:</span> {r.metrics.map((m) => `${m.v} ${m.l}`).join(' · ')}
          {' · '}<span className="font-medium">Data:</span> {r.dataset}
        </p>
      </div>
    ))}
  </div>
);

const Research = () => (
  <section id="research" className="section">
    <div className="wrap">
      <h2 className="section-title">Research</h2>

      <p className="leading-relaxed">
        Deep networks are very good at outlining organs in medical scans, but they are bad at knowing when they are
        wrong. My PhD research focuses on building medical image segmentation systems that can measure their own
        uncertainty, diagnose their failures, and correct them.
      </p>

      <h3 className="mt-8 font-semibold">Research interests</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {interests.map((it) => (
          <li key={it.title} className="leading-relaxed">
            <span className="font-medium text-slate-900">{it.title}:</span> {it.body}
          </li>
        ))}
      </ul>

      {/* Current project */}
      <div className="mt-12 rounded-lg border border-slate-200 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">Current project</p>
        <h3 className="mt-2 text-xl font-semibold">{flagship.title}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {flagship.lab} · {flagship.period} · <span className="text-slate-700">{flagship.status}</span>
        </p>

        <h4 className="mt-6 font-semibold">Problem</h4>
        <p className="mt-1 leading-relaxed">{flagship.problem}</p>

        <h4 className="mt-5 font-semibold">Approach</h4>
        <p className="mt-1 leading-relaxed">{flagship.approach}</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          {pipeline.map((s) => (
            <li key={s.id} className="leading-relaxed">
              <span className="font-medium text-slate-900">{s.title}:</span> {s.body}
            </li>
          ))}
        </ol>

        <h4 className="mt-5 font-semibold">My contributions</h4>
        <ul className="mt-1 list-disc space-y-1.5 pl-5">
          {flagship.contributions.map((c) => <li key={c} className="leading-relaxed">{c}</li>)}
        </ul>

        <p className="mt-5 text-sm">
          <span className="font-medium text-slate-900">Datasets:</span> {flagship.datasets.join(', ')}
          <br />
          <span className="font-medium text-slate-900">Tools:</span> {flagship.stack.join(', ')}
        </p>
      </div>

      {/* Publications */}
      <h3 className="mt-12 text-lg font-semibold">Publications</h3>
      <ul className="mt-3 space-y-4">
        {publications.map((p) => (
          <li key={p.title}>
            <p className="font-medium text-slate-900">{p.title}</p>
            <p className="text-sm">{p.authors}</p>
            <p className="text-sm text-slate-500"><em>{p.venue}</em> ({p.status}). {p.note}</p>
          </li>
        ))}
      </ul>

      {/* Other research projects */}
      <h3 className="mt-12 text-lg font-semibold">Other research projects</h3>
      <ProjectList items={researchProjects.filter((r) => !r.course)} />

      {/* Course projects */}
      <h3 className="mt-12 text-lg font-semibold">Course projects</h3>
      <ProjectList items={researchProjects.filter((r) => r.course)} />
    </div>
  </section>
);

export default Research;
