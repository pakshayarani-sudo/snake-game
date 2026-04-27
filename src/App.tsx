import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-dark text-white p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      {/* Scanline Effect */}
      <div className="scanline" />
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_0%,var(--color-cyber-dark)_100%)" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-center z-10"
      >
        {/* Left Side: Status / System Info */}
        <div className="hidden lg:flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#0ff] mb-2 animate-pulse">
              <Terminal className="w-4 h-4" />
              <span className="font-pixel text-[10px] uppercase tracking-widest text-shadow-cyan">System Status</span>
            </div>
            <div className="glass rounded-2xl p-4 flex flex-col gap-4 border-l-2 border-[#0ff]/50">
              {[
                { label: 'Neural Link', value: 'ESTABLISHED', icon: Cpu, color: 'text-[#0ff]' },
                { label: 'Power Grid', value: 'OPTIMAL', icon: Zap, color: 'text-[#f0f]' },
                { label: 'Sync Rate', value: '1.2ms', icon: Activity, color: 'text-white/60' }
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <stat.icon className={`w-4 h-4 ${stat.color} group-hover:animate-glitch`} />
                    <span className="font-pixel text-[8px] uppercase text-white/40">{stat.label}</span>
                  </div>
                  <span className={`font-pixel text-[8px] ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass rounded-2xl p-6 border-r-4 border-r-[#f0f]/30 border-l-4 border-l-[#0ff]">
            <p className="font-pixel text-[8px] text-white/60 leading-relaxed uppercase tracking-[0.2em]">
              Experimental interface merging arcade reflex training with harmonic resonance.
              Precision is mandatory. Stay in the rhythm. 
            </p>
          </div>
        </div>

        {/* Center: Snake Game */}
        <div className="flex flex-col items-center">
          <SnakeGame />
        </div>

        {/* Right Side: Music Player */}
        <div className="flex flex-col items-center lg:items-end gap-8">
           <MusicPlayer />
           
           <div className="hidden lg:flex flex-col items-end gap-2 pr-4 relative">
              <span className="font-pixel text-[8px] uppercase tracking-[0.2em] text-[#f0f] animate-pulse">Transmission 02</span>
              <div className="flex gap-1 h-8 items-end">
                {[1,2,3,4,5,4,3,2,3,4,5,6,3,2,4,5].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [`${h*10}%`, `${(h+2)*10}%`, `${h*10}%`] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                    className="w-1 bg-gradient-to-t from-[#f0f] to-[#0ff] rounded-full"
                  />
                ))}
              </div>
           </div>
        </div>
      </motion.div>

      {/* Floating HUD Labels (Screen Corners) */}
      <div className="absolute top-8 left-8 hidden md:block">
        <h1 className="font-pixel text-2xl font-bold tracking-tighter text-[#0ff]/20 uppercase animate-glitch">
          Neon Rhythm
        </h1>
      </div>
      <div className="absolute bottom-8 right-8 hidden md:block">
        <div className="font-pixel text-[8px] text-white/20 text-right uppercase tracking-[0.5em]">
          Core v.4.2.1 // Building the Future
        </div>
      </div>
    </div>
  );
}

