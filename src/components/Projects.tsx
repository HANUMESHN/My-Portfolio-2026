import { useEffect, useRef } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Credit Card Fraud Detection – Real-Time Risk Scoring',
    description:
      'Built a machine learning pipeline to detect fraudulent credit card transactions and generate real-time risk scores. The system handles highly imbalanced transaction data through preprocessing, feature engineering, model training, validation, and threshold-based classification.',
    tech: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Streamlit',
    ],
    highlights: [
      'Handled highly imbalanced transaction data using appropriate preprocessing and evaluation techniques.',
      'Trained and evaluated an XGBoost classification model for fraud detection.',
      'Implemented threshold-based risk classification for real-time transaction scoring.',
      'Built an interactive Streamlit interface for testing transaction risk predictions.',
    ],
    github: 'https://github.com/HANUMESHN/credit-card-fraud-detection',
    demo: '',
  },

  {
    title: 'Deep Learning for Anomaly Detection in Time-Series Data',
    description:
      'Developed an LSTM-based anomaly detection system for identifying abnormal patterns in time-series sensor data. The project focuses on reconstruction-based anomaly detection and real-time prediction workflows.',
    tech: [
      'Python',
      'LSTM',
      'TensorFlow',
      'Keras',
      'Flask',
      'Pandas',
      'NumPy',
    ],
    highlights: [
      'Built an LSTM autoencoder for unsupervised anomaly detection.',
      'Used reconstruction error to identify abnormal time-series patterns.',
      'Developed a Flask REST API for serving anomaly predictions.',
      'Designed the workflow for real-time sensor-data analysis.',
    ],
    github: 'https://github.com/HANUMESHN/Major-Project',
    demo: '',
  },
];

export default function Projects() {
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
      id="projects"
      ref={sectionRef}
      className="py-24 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="reveal mb-16">
          <span className="font-mono text-blue-400 text-sm">
            03. projects
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Featured Projects
          </h2>

          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mt-3" />
        </div>

        {/* Projects */}
        <div className="space-y-8">

          {projects.map((project, index) => (
            <article
              key={project.title}
              className="reveal glass rounded-2xl p-6 sm:p-8 glass-hover"
            >

              {/* Top */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                <div className="flex-1">

                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-blue-400 text-sm">
                      0{index + 1}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 leading-relaxed max-w-4xl">
                    {project.description}
                  </p>

                </div>

                {/* Links */}
                <div className="flex items-center gap-3">

                  {project.github !== '' && (
                    <a
                      href={
                        project.github.startsWith('http')
                          ? project.github
                          : '#'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/50 transition-colors"
                    >
                      <Github size={17} />
                      GitHub
                    </a>
                  )}

                  {project.demo !== '' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/50 transition-colors"
                    >
                      <ExternalLink size={17} />
                      Demo
                    </a>
                  )}

                </div>

              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="tech-badge px-3 py-1.5 rounded-lg text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex gap-3 text-sm text-slate-400"
                  >
                    <span className="text-blue-400 mt-1 shrink-0">
                      ▹
                    </span>

                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}