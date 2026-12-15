import { profile } from '../data/content';

const Footer = () => (
  <footer className="border-t border-slate-200 py-8">
    <div className="wrap text-sm text-slate-500">
      © {new Date().getFullYear()} {profile.name}
    </div>
  </footer>
);

export default Footer;
