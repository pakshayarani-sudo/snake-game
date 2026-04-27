import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  
  const lastDirectionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = snake.some(segment => segment.x === newFood?.x && segment.y === newFood?.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastDirectionRef.current = INITIAL_DIRECTION;
    setGameOver(false);
    setScore(0);
    setFood(generateFood());
    setGameStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (lastDirectionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (lastDirectionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (lastDirectionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (lastDirectionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (gameOver || !gameStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };
        head.x += direction.x;
        head.y += direction.y;
        
        lastDirectionRef.current = direction;

        // Collision Check
        if (
          head.x < 0 || head.x >= GRID_SIZE ||
          head.y < 0 || head.y >= GRID_SIZE ||
          prevSnake.some(segment => segment.x === head.x && segment.y === head.y)
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Food Check
        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, 120);
    return () => clearInterval(interval);
  }, [direction, food, gameOver, gameStarted, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Background
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#f0f';
    ctx.fillStyle = '#f0f';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Snake
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#0ff';
    ctx.fillStyle = '#0ff';
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      if (isHead) {
        ctx.fillStyle = '#fff';
      } else {
        ctx.fillStyle = '#0ff';
      }
      
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      // Rounded rectangles for snake
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 4);
      ctx.fill();
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex justify-between w-full max-w-[400px] mb-4 items-end">
        <h2 className="font-pixel text-sm font-bold tracking-tight neon-text-cyan uppercase group hover:animate-glitch cursor-default">
          Neon Snake
        </h2>
        <div className="flex flex-col items-end">
          <span className="font-pixel text-[8px] uppercase tracking-widest text-[#0ff]/60 font-medium mb-1">Score</span>
          <span className="font-pixel text-xl font-bold neon-text-pink leading-none">{score.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden neon-border-cyan bg-[#0a0a0f] p-1 shadow-[0_0_30px_rgba(0,255,255,0.2)]">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="rounded-lg"
        />
        
        <AnimatePresence>
          {!gameStarted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <motion.div
                 animate={{ scale: [1, 1.1, 1], filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)'] }}
                 transition={{ repeat: Infinity, duration: 2 }}
              >
                <Play className="w-16 h-16 text-[#0ff] mb-4 cursor-pointer" onClick={() => setGameStarted(true)} />
              </motion.div>
              <h3 className="text-xs font-pixel font-bold uppercase tracking-widest mb-2 neon-text-cyan">Ready to Pulse?</h3>
              <p className="font-pixel text-[8px] text-white/50 mb-6 uppercase tracking-wider">Use WASD or Arrows</p>
              <button 
                onClick={() => setGameStarted(true)}
                className="px-8 py-3 bg-[#0ff] text-black font-pixel text-[10px] font-bold uppercase tracking-widest rounded-sm hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,255,255,0.5)]"
              >
                Initalize
              </button>
            </motion.div>
          )}

          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
            >
              <Trophy className="w-16 h-16 text-[#f0f] mb-4 animate-glitch" />
              <h3 className="text-xl font-pixel font-bold uppercase tracking-widest text-[#f0f] mb-4">Grid Offline</h3>
              <p className="font-pixel text-white/60 uppercase tracking-widest text-[8px] mb-8">Data Restored: {score}</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-3 px-8 py-4 bg-[#f0f] text-white font-pixel text-[10px] font-bold uppercase tracking-widest rounded-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(240,0,240,0.5)]"
              >
                <RefreshCw className="w-4 h-4" />
                Reconnect
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 w-full opacity-40">
        <div className="font-pixel text-[8px] border-l border-[#0ff]/30 pl-3 py-1 uppercase tracking-widest">
          <p className="font-bold text-[#0ff]">Protocol 8.2</p>
          <p>Buffer: 1024kb</p>
        </div>
        <div className="font-pixel text-[8px] border-r border-[#f0f]/30 pr-3 py-1 text-right uppercase tracking-widest">
          <p className="font-bold text-[#f0f]">Neural Sync</p>
          <p>Latency: 2ms</p>
        </div>
      </div>
    </div>
  );
}
