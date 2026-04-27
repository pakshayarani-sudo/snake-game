import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, ListMusic, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "Synth Mind",
    color: "from-[#00f2fe] to-[#4facfe]",
    duration: 184
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "Neural Rider",
    color: "from-[#f093fb] to-[#f5576c]",
    duration: 212
  },
  {
    id: 3,
    title: "Midnight Circuit",
    artist: "Glitch Core",
    color: "from-[#43e97b] to-[#38f9d7]",
    duration: 156
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= track.duration) {
            handleNext();
            return 0;
          }
          return p + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, track, currentTrackIndex]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass rounded-3xl p-6 w-full max-w-sm flex flex-col gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[#0ff]/10">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#0ff] animate-pulse" />
          <span className="font-pixel text-[8px] uppercase font-bold tracking-widest text-[#0ff]/60">Streaming Link</span>
        </div>
        <ListMusic className="w-4 h-4 text-white/30 cursor-pointer hover:text-white transition-colors" />
      </div>

      <div className="relative aspect-square rounded-2xl overflow-hidden group border border-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`absolute inset-0 bg-gradient-to-br ${track.color} p-8 flex flex-col justify-end relative`}
          >
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
            
            <div className="absolute top-4 right-4 text-black/20">
              <Music className="w-24 h-24" />
            </div>
            <motion.div 
               animate={isPlaying ? { scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] } : {}}
               transition={{ repeat: Infinity, duration: 4 }}
               className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 shadow-lg border border-white/20"
            >
              <Music className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-1">
        <motion.h3 
          key={track.title}
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-pixel text-xs font-bold tracking-tight text-white mb-1 group-hover:animate-glitch cursor-default"
        >
          {track.title}
        </motion.h3>
        <p className="font-pixel text-[8px] text-[#f0f]/80 font-medium tracking-wide uppercase">{track.artist}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between font-pixel text-[7px] font-bold text-white/30 uppercase tracking-widest">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(track.duration)}</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className={`h-full bg-gradient-to-r ${track.color} shadow-[0_0_10px_rgba(255,255,255,0.3)]`}
            initial={{ width: 0 }}
            animate={{ width: `${(progress / track.duration) * 100}%` }}
            transition={{ type: "tween", duration: 1 }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <Volume2 className="w-4 h-4 text-white/30" />
        <div className="flex items-center gap-6">
          <SkipBack 
            className="w-5 h-5 text-white/60 cursor-pointer hover:text-white transition-colors hover:scale-110" 
            onClick={handlePrev}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </motion.button>
          <SkipForward 
            className="w-5 h-5 text-white/60 cursor-pointer hover:text-white transition-colors hover:scale-110" 
            onClick={handleNext}
          />
        </div>
        <div className="w-4 h-4" /> {/* Spacer */}
      </div>
    </div>
  );
}
