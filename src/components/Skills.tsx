import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    title: 'Backend Development',
    color: 'from-blue-500 to-blue-600',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 88 },
      { name: 'Flask', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT / OAuth2', level: 82 },
      { name: 'API Integration', level: 85 },
    ],
  },
  {
    title: 'AI / Machine Learning',
    color: 'from-cyan-500 to-teal-600',
    skills: [
      { name: 'Machine Learning', level: 85 },
      { name: 'LLM Integration', level: 82 },
      { name: 'Prompt Engineering', level: 82 },
      { name: 'TensorFlow / Keras', level: 78 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'Pandas / NumPy', level: 88 },
    ],
  },
  {
    title: 'Databases',
    color: 'from-emerald-500 to-emerald-600',
    skills: [
      { name: 'MySQL', level: 82 },
      { name: 'MongoDB', level: 75 },
      { name: 'SQL', level: 85 },
      { name: 'Database Design', level: 78 },
      { name: 'Supabase', level: 78 },
    ],
  },
  {
    title: 'Tools & Engineering',
    color: 'from-slate-400 to-slate-500',
    skills: [
      { name: 'Git / GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Postman', level: 88 },
      { name: 'Google Colab', level: 88 },
      { name: 'Docker', level: 70 },
      { name: 'Linux / CLI', level: 72 },
    ],
  },
];

const techTags = [
  'Python',
  'FastAPI',
  'Flask',
  'REST APIs',
  'JWT',
  'OAuth2',
  'OpenAI API',
  'Gemini API',
  'LLM Integration',
  'Prompt Engineering',
  'Machine Learning',
  'Deep Learning',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'MySQL',
  'MongoDB',
  'SQL',
  'Supabase',
  'Git',
  'GitHub',
  'Postman',
  'Docker',
  'Google Colab',
  'Linux',
];

function SkillBar({
  name,
  level,
  color,
}: {
  name: string;
  level: number;
  color: string;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && barRef.current) {
          barRef.current.style.width = `${level}%`;
        }
      },
      { threshold: 0.2 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [level]);

  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-slate-300 text-sm">
          {name}
        </span>

        <span className="text-slate-400 text-xs font-mono">
          {level}%
        </span>
      </div>

      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          style={{
            width: '0%',
            transition: 'width 1.2s ease',
          }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals =
      sectionRef.current?.querySelectorAll('.reveal');

    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">
            02. skills
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Technical Skills
          </h2>

          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        {/* Skill groups */}
        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="glass rounded-2xl p-5 glass-hover"
            >
              <h3
                className={`font-semibold text-sm mb-5 bg-gradient-to-r ${group.color} bg-clip-text text-transparent`}
              >
                {group.title}
              </h3>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={group.color}
                  />
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Technology cloud */}
        <div className="reveal">

          <h3 className="text-slate-400 text-sm font-mono mb-4">
            // technologies
          </h3>

          <div className="flex flex-wrap gap-2">

            {techTags.map((tag) => (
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