import { Github, Linkedin, Mail, Code2, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#070c1a] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center">
              <Code2 size={14} className="text-white" />
            </div>
            <span className="font-mono text-sm text-white">N Hanumesh</span>
            <span className="text-slate-600 text-xs font-mono">— Backend AI Engineer</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/HANUMESHN"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/hanumesh-nayak-183699264"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="mailto:hanumesh8547@gmail.com"
              className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
          </div>

          <p className="text-slate-600 text-xs flex items-center gap-1">
            &copy; {year} N Hanumesh. Built with
            <Heart size={11} className="text-red-500 mx-0.5" />
            React
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap justify-center gap-4 text-xs text-slate-600 font-mono">
          <a href="#hero" className="hover:text-slate-400 transition-colors">home</a>
          <a href="#about" className="hover:text-slate-400 transition-colors">about</a>
          <a href="#skills" className="hover:text-slate-400 transition-colors">skills</a>
          <a href="#projects" className="hover:text-slate-400 transition-colors">projects</a>
          <a href="#experience" className="hover:text-slate-400 transition-colors">experience</a>
          <a href="#certifications" className="hover:text-slate-400 transition-colors">certifications</a>
          <a href="#contact" className="hover:text-slate-400 transition-colors">contact</a>
          <a href="/Hanumesh_resume_BAI.pdf" download className="hover:text-blue-400 transition-colors">resume.pdf</a>
        </div>
      </div>
    </footer>
  );
}
