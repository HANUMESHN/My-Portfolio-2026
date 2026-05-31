import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Calendar, Target } from 'lucide-react';

const highlights = [
  { label: 'CGPA', value: '8.8', sub: 'B.E CSE AI&ML' },
  { label: 'Projects', value: '2+', sub: 'Production-level' },
  { label: 'Internship', value: '1', sub: 'Generative AI' },
  { label: 'Hackathon', value: '2nd', sub: 'Luminous Hack' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">01. about</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">About Me</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="reveal space-y-5">
            <p className="text-slate-300 text-base leading-relaxed">
              I'm a final-year Computer Science student at{' '}
              <span className="text-blue-400 font-medium">RNS Institute of Technology</span>,
              Bengaluru, specializing in AI & Machine Learning. I'm deeply passionate about
              building robust backend systems that power intelligent applications.
            </p>
            <p className="text-slate-300 text-base leading-relaxed">
              My work spans from designing secure REST APIs with FastAPI and Flask to deploying
              ML models in production. I've worked on real-world problems like fraud detection and
              anomaly detection, integrating LLMs into practical workflows during my internship at
              Learners Byte.
            </p>
            <p className="text-slate-300 text-base leading-relaxed">
              I'm actively looking for Backend Developer or AI Engineer roles where I can
              contribute to scalable, impactful systems. I enjoy the challenge of making
              ML models production-ready — from latency optimization to API security.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <GraduationCap size={18} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Institution</p>
                  <p className="text-sm text-white font-medium">RNSIT, Bengaluru</p>
                </div>
              </div>
              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <Calendar size={18} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Graduation</p>
                  <p className="text-sm text-white font-medium">2026</p>
                </div>
              </div>
              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <MapPin size={18} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm text-white font-medium">Bengaluru, India</p>
                </div>
              </div>
              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <Target size={18} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Goal</p>
                  <p className="text-sm text-white font-medium">Backend AI Engineer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: stats */}
          <div className="reveal">
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map(h => (
                <div
                  key={h.label}
                  className="glass glass-hover rounded-2xl p-6 text-center cursor-default"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">{h.value}</div>
                  <div className="text-white font-semibold text-sm">{h.label}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{h.sub}</div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">Core Interests</h3>
              <div className="space-y-2">
                {[
                  'Backend API Development (FastAPI, Flask)',
                  'LLM Integration & Prompt Engineering',
                  'API Security (JWT, OAuth2)',
                  'Machine Learning in Production',
                  'Low-latency System Design',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
