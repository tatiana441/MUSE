import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Type, Gauge, FlipHorizontal } from 'lucide-react';
import { ScriptItem } from '../types';

interface TeleprompterModalProps {
  script: ScriptItem;
  isOpen: boolean;
  onClose: () => void;
}

export const TeleprompterModal: React.FC<TeleprompterModalProps> = ({
  script,
  isOpen,
  onClose,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(3); // 1 to 10
  const [fontSize, setFontSize] = useState<number>(32); // px
  const [isMirrored, setIsMirrored] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Auto-scroll loop
  useEffect(() => {
    if (!isPlaying || countdown !== null) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let lastTime = performance.now();

    const scrollLoop = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      const pixelsPerSecond = speed * 28;
      scrollContainer.scrollTop += pixelsPerSecond * delta;

      if (scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight) {
        setIsPlaying(false);
      } else {
        animationFrameRef.current = requestAnimationFrame(scrollLoop);
      }
    };

    animationFrameRef.current = requestAnimationFrame(scrollLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, speed, countdown]);

  // Start with 3s countdown
  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setCountdown(3);
    }
  };

  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCountdown(null);
      setIsPlaying(true);
    }
  }, [countdown]);

  const handleReset = () => {
    setIsPlaying(false);
    setCountdown(null);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0B0F] text-white flex flex-col justify-between select-none">
      {/* Top Floating Controls Bar */}
      <header className="p-4 bg-[#131317]/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#1F1F29] flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
          <div>
            <h2 className="text-sm font-bold text-white line-clamp-1">{script.title}</h2>
            <span className="text-[11px] text-[#ffb0ca]">Modo Teleprompter para Grabación</span>
          </div>
        </div>

        {/* Speed & Font Adjustment controls */}
        <div className="flex items-center gap-3">
          {/* Mirror toggle */}
          <button
            onClick={() => setIsMirrored(!isMirrored)}
            className={`p-2 rounded-xl border transition-colors ${
              isMirrored
                ? 'border-[#ff479b] text-[#ff479b] bg-[#ff479b]/15'
                : 'border-white/10 text-[#e2bdc7] hover:bg-white/5'
            }`}
            title="Modo espejo"
          >
            <FlipHorizontal size={18} />
          </button>

          {/* Font Size */}
          <div className="hidden sm:flex items-center gap-1.5 bg-[#15151D] border border-white/10 px-3 py-1.5 rounded-xl text-xs">
            <Type size={14} className="text-[#e2bdc7]" />
            <button
              onClick={() => setFontSize((s) => Math.max(20, s - 4))}
              className="px-1.5 text-base font-bold hover:text-[#ff479b]"
            >
              -
            </button>
            <span className="w-5 text-center font-bold text-white">{fontSize}</span>
            <button
              onClick={() => setFontSize((s) => Math.min(60, s + 4))}
              className="px-1.5 text-base font-bold hover:text-[#ff479b]"
            >
              +
            </button>
          </div>

          {/* Speed slider */}
          <div className="flex items-center gap-2 bg-[#15151D] border border-white/10 px-3 py-1.5 rounded-xl text-xs">
            <Gauge size={14} className="text-[#ff479b]" />
            <input
              type="range"
              min={1}
              max={8}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-16 sm:w-24 accent-[#ff479b]"
            />
            <span className="font-bold text-white w-4">{speed}x</span>
          </div>
        </div>
      </header>

      {/* Countdown Overlay */}
      {countdown !== null && (
        <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center">
          <span className="text-8xl font-black text-[#ff479b] animate-ping">
            {countdown === 0 ? '¡ACCIÓN!' : countdown}
          </span>
          <span className="text-sm font-semibold text-white mt-6">Prepárate frente a la cámara</span>
        </div>
      )}

      {/* Main Scrolling Text Stage */}
      <main
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-6 sm:px-16 py-32 max-w-4xl mx-auto w-full scrollbar-none transition-all ${
          isMirrored ? '-scale-x-100' : ''
        }`}
      >
        <div className="flex flex-col gap-10 leading-relaxed font-bold tracking-tight text-center sm:text-left">
          {/* Eyeline marker line */}
          <div className="fixed top-1/2 left-0 right-0 h-0.5 bg-[#ff479b]/25 pointer-events-none z-10 flex items-center justify-between px-4">
            <span className="text-[10px] text-[#ff479b] font-mono uppercase bg-black/60 px-2 py-0.5 rounded">
              Línea de mirada 👁️
            </span>
          </div>

          {/* Hook */}
          <div className="p-6 rounded-3xl bg-[#15151D]/60 border border-[#ff479b]/30">
            <span className="text-xs uppercase tracking-widest text-[#ff479b] block mb-2 font-black">
              GANCHO (0-3s)
            </span>
            <p style={{ fontSize: `${fontSize * 1.15}px`, lineHeight: 1.35 }} className="text-white font-extrabold">
              {script.hook.text}
            </p>
          </div>

          {/* Body */}
          <div className="p-6 rounded-3xl bg-[#15151D]/60 border border-white/10">
            <span className="text-xs uppercase tracking-widest text-[#00e475] block mb-2 font-black">
              DESARROLLO
            </span>
            <p style={{ fontSize: `${fontSize}px`, lineHeight: 1.45 }} className="text-[#e4e1e7]">
              {script.body.text}
            </p>
          </div>

          {/* CTA */}
          <div className="p-6 rounded-3xl bg-[#15151D]/60 border border-[#ff479b]/40">
            <span className="text-xs uppercase tracking-widest text-[#ffb0ca] block mb-2 font-black">
              LLAMADO A LA ACCIÓN
            </span>
            <p style={{ fontSize: `${fontSize * 1.1}px`, lineHeight: 1.35 }} className="text-[#ff479b] font-black">
              {script.cta.text}
            </p>
          </div>

          <div className="h-48" /> {/* End spacer for smooth finish */}
        </div>
      </main>

      {/* Floating Bottom Player Bar */}
      <footer className="p-4 bg-[#131317]/95 backdrop-blur-xl border-t border-white/10 flex items-center justify-center gap-4 z-20">
        <button
          onClick={handleReset}
          className="w-12 h-12 rounded-full bg-[#1F1F29] flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          title="Reiniciar desde el inicio"
        >
          <RotateCcw size={20} />
        </button>

        <button
          onClick={handleTogglePlay}
          className="px-8 py-3.5 rounded-full bg-[#ff479b] hover:bg-[#ff479b]/90 text-white font-bold text-base flex items-center gap-2 shadow-[0_4px_25px_rgba(255,71,155,0.5)] active:scale-95 transition-all"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          <span>{isPlaying ? 'Pausar' : 'Iniciar Ensayo'}</span>
        </button>
      </footer>
    </div>
  );
};
