import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 300);
          return 100;
        }
        return prev + Math.random() * 18 + 5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#070c1a] flex flex-col items-center justify-center transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center loader-ring">
          <Code2 size={24} className="text-white" />
        </div>
        <div className="text-center">
          <p className="font-mono text-blue-400 text-sm mb-1">N Hanumesh</p>
          <p className="text-slate-600 text-xs">Loading portfolio...</p>
        </div>
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-200"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="font-mono text-xs text-slate-600">{Math.min(Math.round(progress), 100)}%</p>
      </div>
    </div>
  );
}
