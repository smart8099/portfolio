import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../data/content';

const nav = [
  { name: 'Research', href: '#research' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="wrap flex h-14 items-center justify-between">
        <a href="#top" className="font-semibold text-slate-900">{profile.name}</a>

        <div className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <a key={n.name} href={n.href} className="text-sm text-slate-600 hover:text-slate-900">
              {n.name}
            </a>
          ))}
          <a href={profile.cv} download className="text-sm font-medium text-teal-700 hover:text-teal-800">
            CV
          </a>
        </div>

        <button className="p-1 text-slate-700 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 md:hidden">
          <div className="wrap flex flex-col py-2">
            {[...nav, { name: 'Download CV', href: profile.cv }].map((n) => (
              <a key={n.name} href={n.href} onClick={() => setOpen(false)} className="py-2 text-slate-700">
                {n.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
