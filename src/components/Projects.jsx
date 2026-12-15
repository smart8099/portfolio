import { projects } from '../data/content';

const Projects = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <h2 className="section-title">Projects</h2>
      <div className="space-y-8">
        {projects.map((p) => (
          <div key={p.title}>
            <h3 className="font-semibold">
              {p.title}{' '}
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="link ml-1 text-sm font-normal">
                code ↗
              </a>
            </h3>
            <p className="mt-1 leading-relaxed">{p.blurb}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
