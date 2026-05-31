import { useState, useEffect, useRef } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate a send
    await new Promise(r => setTimeout(r, 1200));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const contactInfo = [
    {
      icon: <Mail size={18} className="text-blue-400" />,
      label: 'Email',
      value: 'hanumeshnayak159@gmail.com',
      href: 'mailto:hanumeshnayak159@gmail.com',
    },
    {
      icon: <Linkedin size={18} className="text-blue-400" />,
      label: 'LinkedIn',
      value: 'hanumesh-nayak-183699264',
      href: 'https://www.linkedin.com/in/hanumesh-nayak-183699264',
    },
    {
      icon: <Github size={18} className="text-blue-400" />,
      label: 'GitHub',
      value: 'github.com/HANUMESHN',
      href: 'https://github.com/HANUMESHN',
    },
    {
      icon: <MapPin size={18} className="text-blue-400" />,
      label: 'Location',
      value: 'Bengaluru, Karnataka, India',
      href: null,
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">07. contact</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Get In Touch</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left */}
          <div className="reveal">
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              I'm currently open to Backend Developer and AI Engineer roles, internships, and
              collaborative projects. Whether you have a question or just want to say hi — my inbox
              is open. I'll try to get back within 24 hours.
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map(info => (
                <div key={info.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="text-white text-sm hover:text-blue-400 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white text-sm">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-5 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">Available for hire</span>
              </div>
              <p className="text-slate-400 text-sm">
                Graduating in 2026. Ready to take on backend engineering challenges in startups or product companies.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            {status === 'sent' ? (
              <div className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">Message sent!</h3>
                <p className="text-slate-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 font-mono">name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 font-mono">email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 font-mono">subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    placeholder="Job opportunity / Collaboration / Other"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 font-mono">message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role, project, or what you need..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 py-3 btn-primary text-white font-medium rounded-xl disabled:opacity-60 transition-all"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full loader-ring" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
