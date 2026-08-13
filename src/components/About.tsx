import { useEffect, useRef } from 'react';
import {
  GraduationCap,
  MapPin,
  Calendar,
  Target,
} from 'lucide-react';

const highlights = [
  { label: 'CGPA', value: '8.8', sub: 'B.E CSE AI&ML' },
  { label: 'Projects', value: '2+', sub: 'Production-level' },
  { label: 'Internship', value: '1', sub: 'Generative AI' },
  { label: 'Hackathon', value: '2nd', sub: 'Luminous Hack' },
];

export default function About() {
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

    const reveals = sectionRef.current?.querySelectorAll('.reveal');

    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="reveal mb-16">
          <span className="text-blue-400 font-mono text-sm">
            01. about
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            About Me
          </h2>

          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left side */}
          <div className="reveal space-y-5">

            <p className="text-slate-300 text-base leading-relaxed">
              I'm a B.E. graduate in Artificial Intelligence & Machine
              Learning from{' '}
              <span className="text-blue-400 font-medium">
                RNS Institute of Technology
              </span>
              , Bengaluru. I'm focused on Backend Development and AI
              Engineering, with hands-on experience building APIs,
              machine learning systems, and production-oriented
              applications.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              My work involves developing secure REST APIs with FastAPI
              and Flask, building machine learning solutions, integrating
              AI models into applications, and working with databases
              and modern developer tools.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              I enjoy solving practical engineering problems and turning
              ideas into reliable software. I'm currently looking for
              opportunities as a{' '}
              <span className="text-white font-medium">
                Backend Developer or AI Engineer
              </span>
              , where I can contribute to real-world projects and grow
              through hands-on engineering experience.
            </p>

            {/* Education / information cards */}
            <div className="grid grid-cols-2 gap-3 pt-2">

              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <GraduationCap
                  size={18}
                  className="text-blue-400 mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Institution
                  </p>

                  <p className="text-sm text-white font-medium">
                    RNSIT, Bengaluru
                  </p>
                </div>
              </div>

              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <Calendar
                  size={18}
                  className="text-blue-400 mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Graduation
                  </p>

                  <p className="text-sm text-white font-medium">
                    2026
                  </p>
                </div>
              </div>

              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-blue-400 mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Location
                  </p>

                  <p className="text-sm text-white font-medium">
                    Bengaluru, India
                  </p>
                </div>
              </div>

              <div className="glass p-3 rounded-xl flex items-start gap-3">
                <Target
                  size={18}
                  className="text-blue-400 mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Goal
                  </p>

                  <p className="text-sm text-white font-medium">
                    Backend / AI Engineer
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right side */}
          <div className="reveal">

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">

              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="glass glass-hover rounded-2xl p-6 text-center cursor-default"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {h.value}
                  </div>

                  <div className="text-white font-semibold text-sm">
                    {h.label}
                  </div>

                  <div className="text-slate-500 text-xs mt-1">
                    {h.sub}
                  </div>
                </div>
              ))}

            </div>

            {/* Core interests */}
            <div className="glass rounded-2xl p-5">

              <h3 className="text-white font-semibold mb-4 text-sm">
                Core Interests
              </h3>

              <div className="space-y-2">

                {[
                  'Backend API Development (FastAPI, Flask)',
                  'LLM Integration & Prompt Engineering',
                  'API Security (JWT, OAuth2)',
                  'Machine Learning in Production',
                  'Low-Latency System Design',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-slate-300 text-sm"
                  >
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