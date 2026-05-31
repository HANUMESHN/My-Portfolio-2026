import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    title: 'Core & Backend',
    color: 'from-blue-500 to-blue-600',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 85 },
      { name: 'Flask', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT / OAuth2', level: 82 },
    ],
  },
  {
    title: 'AI / ML',
    color: 'from-cyan-500 to-teal-600',
    skills: [
      { name: 'Machine Learning', level: 85 },
      { name: 'LLMs / Prompt Eng.', level: 82 },
      { name: 'TensorFlow / Keras', level: 78 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'NumPy / Pandas', level: 88 },
    ],
  },
  {
    title: 'Databases',
    color: 'from-emerald-500 to-emerald-600',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 75 },
      { name: 'SQL', level: 82 },
    ],
  },
  {
    title: 'Tools & Others',
    color: 'from-slate-400 to-slate-500',
    skills: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'VS Code / Postman', level: 90 },
      { name: 'Google Colab', level: 88 },
      { name: 'JavaScript', level: 65 },
      { name: 'React (basics)', level: 60 },
    ],
  },
];

const techTags = [
  'Python', 'FastAPI', 'Flask', 'REST API', 'JWT', 'OAuth2',
  'OpenAI API', 'Gemini API', 'LLMs', 'Prompt Engineering',
  'Machine Learning', 'Deep Learning', 'LSTM', 'Anomaly Detection',
  'Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy',
  'MySQL', 'MongoDB', 'SQL',
  'Git', 'GitHub', 'Postman', 'Google Colab',
  'OOP', 'DBMS', 'Cloud Computing', 'DSA',
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && barRef.current) {
          barRef.current.style.width = `${level}%`;
        }
      },
      { threshold: 0.2 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-slate-300 text-sm">{name}</span>
        <span className="text-slate-500 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          style={{ width: '0%', transition: 'width 1.2s ease' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">02. skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Technical Skills</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {skillGroups.map(group => (
            <div key={group.title} className="glass rounded-2xl p-5 glass-hover">
              <h3 className={`font-semibold text-sm mb-5 gradient-text`}>{group.title}</h3>
              <div className="space-y-4">
                {group.skills.map(s => (
                  <SkillBar key={s.name} name={s.name} level={s.level} color={group.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags cloud */}
        <div className="reveal">
          <h3 className="text-slate-400 text-sm font-mono mb-4">// all technologies</h3>
          <div className="flex flex-wrap gap-2">
            {techTags.map(tag => (
              <span
                key={tag}
                className="tech-badge px-3 py-1.5 rounded-lg text-sm font-mono cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
