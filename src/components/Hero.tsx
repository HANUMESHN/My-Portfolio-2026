import { useEffect, useRef, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import ResumeAccessModal from './ResumeAccessModal';

const roles = [
  'Backend Developer',
  'AI Engineer',
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Resume access modal
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = setTimeout(
        () => setTypedText(currentRole.slice(0, typedText.length + 1)),
        80
      );
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(
        () => setTypedText(typedText.slice(0, -1)),
        40
      );
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) {
          p.vx *= -1;
        }

        if (p.y < 0 || p.y > canvas.height) {
          p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);

            ctx.strokeStyle = `rgba(37, 99, 235, ${
              0.08 * (1 - dist / 120)
            })`;

            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <canvas ref={canvasRef} id="particles-canvas" />

        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1526] to-[#0a1628]" />

        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />

        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: text */}
            <div className="fade-in-up">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                Hi, I'm{' '}
                <span className="gradient-text block sm:inline">
                  N HANUMESH
                </span>
              </h1>

              <div className="flex items-center gap-2 mb-6 h-10">
                <span className="text-xl sm:text-2xl text-slate-300 font-medium">
                  {typedText}
                </span>

                <span className="w-0.5 h-7 bg-blue-400 animate-pulse" />
              </div>

              <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                Backend AI Engineer building scalable APIs and deploying ML
                models. Experienced with FastAPI, Flask, and LLMs. Strong in
                API security (JWT/OAuth2), low-latency systems, and
                production-ready deployments.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">

                {/* Resume button */}
                <button
                  type="button"
                  onClick={() => setIsResumeModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 btn-primary text-white font-medium rounded-lg text-sm"
                >
                  <Download size={16} />
                  Download Resume
                </button>

                {/* Get in touch */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-lg text-sm transition-all"
                >
                  Get in touch
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-4">

                <a
                  href="https://www.linkedin.com/in/hanumesh-nayak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>

                <a
                  href="https://github.com/HANUMESHN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>

                <a
                  href="mailto:hanumesh8547@gmail.com"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-cyan-600/20 border border-white/10 hover:border-cyan-500/40 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>

                <span className="text-slate-600 text-xs font-mono ml-1">
                  hanumesh8547@gmail.com
                </span>
              </div>
            </div>

            {/* Right: profile image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative float-anim">

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 blur-xl scale-110" />

                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-blue-500/40">
                  <img
  src="/profile.png"
  alt="N Hanumesh"
  className="w-full h-full object-cover object-top"
/>
                </div>

                {/* Stats badges */}
                <div className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-xl text-xs">
                  <div className="text-white font-semibold">
                    CGPA 8.8
                  </div>

                  <div className="text-slate-400">
                    B.E CSE(AI&ML)
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 glass px-3 py-2 rounded-xl text-xs">
                  <div className="text-green-400 font-semibold">
                    2nd Place
                  </div>

                  <div className="text-slate-400">
                    Hackathon
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-blue-400 transition-colors animate-bounce"
        >
          <ChevronDown size={22} />
        </a>
            
      </section>

      <ResumeAccessModal
  isOpen={isResumeModalOpen}
  onClose={() => setIsResumeModalOpen(false)}
  onVerified={(name, email) => {
    console.log('Resume access verified:', {
      name,
      email,
    });

    setIsResumeModalOpen(false);

    window.open('/Hanumesh_resume_BAI.pdf', '_blank');
  }}
/>
</>
);
}