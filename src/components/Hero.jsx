import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { profile } from '../data/content';

const Hero = () => (
  <section id="top" className="wrap pb-14 pt-16 md:pt-20">
    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{profile.name}</h1>
    <p className="mt-3 text-lg font-medium text-teal-700">{profile.role}</p>
    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
      <FiMapPin size={14} /> {profile.affiliation} · {profile.location}
    </p>

    <p className="mt-6 text-[17px] leading-relaxed">{profile.intro}</p>

    <p className="mt-5 rounded-md border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
      <strong>{profile.availability}.</strong> {profile.availabilityNote}
    </p>

    <div className="mt-7 flex flex-wrap gap-3">
      <a href={profile.cv} download className="btn-primary"><FiDownload size={16} /> Download CV</a>
      <a href={`mailto:${profile.email}`} className="btn-outline"><FiMail size={16} /> Email</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline"><FiLinkedin size={16} /> LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline"><FiGithub size={16} /> GitHub</a>
    </div>
  </section>
);

export default Hero;
