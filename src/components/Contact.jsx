import { useState } from 'react';
import { profile } from '../data/content';

const encode = (data) =>
  Object.keys(data).map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`).join('&');

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', organization: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      setForm({ name: '', email: '', organization: '', message: '' });
    } catch {
      setState('error');
    }
  };

  const field =
    'w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600';

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <h2 className="section-title">Contact</h2>
        <p className="leading-relaxed">
          I'm looking for research and applied ML internships in computer vision, medical imaging, agentic AI and
          trustworthy ML. The best way to reach me is by email at{' '}
          <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>, or you can use the form below.
        </p>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          className="mt-6 space-y-3"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden"><label>Leave empty <input name="bot-field" /></label></p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className={field} name="name" placeholder="Name" value={form.name} onChange={onChange} required />
            <input className={field} type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required />
          </div>
          <input className={field} name="organization" placeholder="Company or lab (optional)" value={form.organization} onChange={onChange} />
          <textarea className={`${field} min-h-[120px]`} name="message" placeholder="Message" value={form.message} onChange={onChange} required />
          <button type="submit" disabled={state === 'sending'} className="btn-primary disabled:opacity-60">
            {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {state === 'sent' && <p className="text-sm text-teal-700">Thanks, your message was sent.</p>}
          {state === 'error' && (
            <p className="text-sm text-red-600">Something went wrong. Please email me directly at {profile.email}.</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
