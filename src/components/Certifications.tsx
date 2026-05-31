import { useEffect, useRef } from 'react';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: 'Python for Everybody',
    issuer: 'Coursera',
    date: '2025',
    desc: 'Comprehensive Python programming from basics to data structures and APIs.',
    color: 'from-blue-500/20 to-blue-600/5',
    badge: 'Python',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Udemy',
    date: '2024',
    desc: 'Supervised and unsupervised learning, neural networks, and ML best practices.',
    color: 'from-cyan-500/20 to-cyan-600/5',
    badge: 'ML',
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">05. certifications</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Certifications</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((c, i) => (
            <div
              key={c.title}
              className="reveal glass glass-hover rounded-2xl p-5 flex flex-col"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-4 border border-white/10`}>
                <Award size={18} className="text-white/80" />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-white font-semibold text-sm leading-tight">{c.title}</h3>
                  <span className="shrink-0 tech-badge px-2 py-0.5 rounded text-xs font-mono">{c.badge}</span>
                </div>
                <p className="text-blue-400 text-xs mb-2">{c.issuer}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{c.desc}</p>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                <span className="font-mono text-xs text-slate-500">{c.date}</span>
                <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
                  <ExternalLink size={12} /> View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
