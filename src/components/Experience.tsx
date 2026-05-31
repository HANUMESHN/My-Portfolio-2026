import { useEffect, useRef } from 'react';
import { Briefcase, Award, ExternalLink } from 'lucide-react';

const experiences = [
  {
    type: 'internship',
    role: 'Generative AI Intern',
    company: 'Learners Byte',
    period: 'Feb 2026',
    duration: '4 months',
    location: 'Remote',
    responsibilities: [
      'Engineered multi-provider LLM prompt pipelines (OpenAI GPT-4, Gemini Pro) automating content generation workflows across content categories, reducing manual drafting time by 40%.',
      'Optimized LLM API responses using prompt engineering to ensure consistent, reliable, and high-quality outputs across diverse content types.',
      'Developed AI-powered automation tools integrating Notion AI to streamline end-to-end productivity workflows.',
    ],
    tags: ['OpenAI GPT-4', 'Gemini Pro', 'Prompt Engineering', 'Notion AI', 'Python', 'FastAPI'],
  },
];

const achievements = [
  {
    title: '2nd Place — Luminous Hackathon',
    description: 'Built an AI-powered solution under strict time constraints, competing against teams from multiple colleges.',
    icon: '🏆',
  },
  {
    title: 'Problem Solver — Chess, Sudoku & Rubik\'s Cube',
    description: 'Strong logical thinking and pattern recognition skills developed through competitive puzzle-solving activities.',
    icon: '♟',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative">
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">04. experience</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Experience & Achievements</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="reveal text-slate-400 text-sm font-mono mb-4 flex items-center gap-2">
              <Briefcase size={14} className="text-blue-400" /> // internships
            </h3>
            {experiences.map((exp, i) => (
              <div key={i} className="reveal relative pl-6 border-l-2 border-blue-600/30">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-[#0a0f1e]" />

                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h4 className="text-white font-bold text-lg">{exp.role}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-blue-400 font-medium text-sm">{exp.company}</span>
                        <span className="text-slate-600 text-xs">•</span>
                        <span className="text-slate-500 text-xs">{exp.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-slate-400 bg-white/5 px-2 py-1 rounded">{exp.period}</span>
                      <p className="text-slate-600 text-xs mt-1">{exp.duration}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.responsibilities.map((r, ri) => (
                      <li key={ri} className="flex items-start gap-2 text-slate-300 text-sm leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-blue-400 mt-2 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map(t => (
                      <span key={t} className="tech-badge px-2 py-0.5 rounded text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Education */}
            <h3 className="reveal text-slate-400 text-sm font-mono mt-8 mb-4 flex items-center gap-2">
              <ExternalLink size={14} className="text-blue-400" /> // education
            </h3>
            {[
              { degree: 'B.E — CSE (AI & ML)', school: 'RNS Institute of Technology', year: '2026', score: 'CGPA: 8.8' },
              { degree: '12th — CBSE', school: 'Jawahar Navodaya Vidyalaya, CJ Halli', year: '2021', score: '87.6%' },
              { degree: '10th — CBSE', school: 'Jawahar Navodaya Vidyalaya, CJ Halli', year: '2019', score: '88%' },
            ].map((edu, i) => (
              <div key={i} className="reveal relative pl-6 border-l-2 border-cyan-600/20">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-600/70 border-2 border-[#0a0f1e]" />
                <div className="glass rounded-2xl p-4">
                  <div className="flex justify-between flex-wrap gap-2">
                    <div>
                      <p className="text-white font-semibold text-sm">{edu.degree}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{edu.school}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-slate-400">{edu.year}</span>
                      <p className="text-emerald-400 text-xs font-semibold mt-0.5">{edu.score}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: achievements */}
          <div>
            <h3 className="reveal text-slate-400 text-sm font-mono mb-6 flex items-center gap-2">
              <Award size={14} className="text-blue-400" /> // achievements
            </h3>
            <div className="reveal space-y-4">
              {achievements.map((a, i) => (
                <div key={i} className="glass glass-hover rounded-2xl p-5">
                  <div className="text-2xl mb-3">{a.icon}</div>
                  <h4 className="text-white font-semibold text-sm mb-2">{a.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{a.description}</p>
                </div>
              ))}
            </div>

            {/* Open to work card */}
            <div className="reveal mt-6 glass rounded-2xl p-5 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">Open to Work</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Actively seeking Backend Developer or AI Engineer roles. Available immediately after graduation (2026).
              </p>
              <a
                href="mailto:hanumeshnayak159@gmail.com"
                className="mt-3 inline-block text-xs text-blue-400 hover:underline"
              >
                hanumeshnayak159@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
