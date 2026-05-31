import { useState, useEffect, useRef } from 'react';
import { Github, ExternalLink, ChevronRight } from 'lucide-react';

type Project = {
  title: string;
  category: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  highlights: string;
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: 'Fraud Detection REST API',
    category: 'Backend + ML',
    description: 'Real-time fraud detection system with FastAPI inference endpoint and JWT-secured routes.',
    problem: 'Financial transactions need sub-100ms fraud screening without compromising security.',
    features: [
      'FastAPI inference endpoint with fraud probability + confidence intervals',
      'JWT (OAuth2) + bcrypt secured prediction and transaction APIs',
      'Sub-100ms latency optimized model serving',
      'Real-time transaction risk scoring pipeline',
    ],
    stack: ['FastAPI', 'Python', 'JWT', 'OAuth2', 'bcrypt', 'Scikit-learn', 'Pandas'],
    highlights: 'Sub-100ms latency',
    github: 'https://github.com/HANUMESHN',
  },
  {
    title: 'Anomaly Detection in Time-Series',
    category: 'Deep Learning + API',
    description: 'LSTM Autoencoder model for anomaly detection in time-series sensor data with Flask API deployment.',
    problem: 'Industrial sensors generate continuous streams; manual inspection is not scalable.',
    features: [
      'LSTM Autoencoder achieving 92% anomaly detection accuracy',
      'Reconstruction error-based anomaly scoring',
      'Flask API for real-time detection with alert triggers',
      'Predictive maintenance use case with live prediction',
    ],
    stack: ['Python', 'TensorFlow', 'LSTM', 'Flask', 'NumPy', 'Pandas', 'Scikit-learn'],
    highlights: '92% accuracy',
    github: 'https://github.com/HANUMESHN',
  },
];

const categories = ['All', 'Backend + ML', 'Deep Learning + API', 'AI / LLM', 'ML'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative">
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10">
          <span className="font-mono text-blue-400 text-sm">03. projects</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Featured Projects</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        {/* Filter */}
        <div className="reveal flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <div
              key={p.title}
              className="reveal project-card glass rounded-2xl p-6 flex flex-col"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-2">
                    {p.category}
                  </span>
                  <h3 className="text-white font-bold text-lg leading-tight">{p.title}</h3>
                </div>
                <span className="shrink-0 ml-3 px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                  {p.highlights}
                </span>
              </div>

              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{p.description}</p>

              {/* Problem */}
              <div className="bg-white/3 border border-white/5 rounded-xl p-3 mb-4">
                <p className="text-xs font-mono text-slate-500 mb-1">// problem statement</p>
                <p className="text-slate-300 text-sm">{p.problem}</p>
              </div>

              {/* Features */}
              <ul className="space-y-1.5 mb-5 flex-1">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-slate-400 text-sm">
                    <ChevronRight size={14} className="text-blue-400 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.stack.map(t => (
                  <span key={t} className="tech-badge px-2 py-0.5 rounded text-xs font-mono">
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-3 border-t border-white/5">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <Github size={15} /> View Code
                </a>
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <a
            href="https://github.com/HANUMESHN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
          >
            <Github size={15} /> View all projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
