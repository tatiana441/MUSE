import React, { useState } from 'react';
import { X, Star, Send, Sparkles, Check } from 'lucide-react';
import { ScriptItem, FeedbackSubmission } from '../types';

interface FeedbackViewProps {
  script?: ScriptItem | null;
  onClose: () => void;
  onSubmitFeedback: (feedback: FeedbackSubmission, refineNow: boolean) => void;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({
  script,
  onClose,
  onSubmitFeedback,
}) => {
  const [rating, setRating] = useState<number>(4);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedChips, setSelectedChips] = useState<string[]>(['Más personal']);
  const [comments, setComments] = useState<string>('');
  const [autoRefine, setAutoRefine] = useState<boolean>(true);

  const improvementOptions = [
    'Hook más atractivo',
    'Más personal',
    'Más corto',
    'Tono más conversacional',
    'Más dinámico',
    'Ejemplos más concretos',
  ];

  const toggleChip = (chip: string) => {
    if (selectedChips.includes(chip)) {
      setSelectedChips(selectedChips.filter((c) => c !== chip));
    } else {
      setSelectedChips([...selectedChips, chip]);
    }
  };

  const handleSubmit = () => {
    onSubmitFeedback(
      {
        scriptId: script?.id || 'general',
        rating,
        improvements: selectedChips,
        comments,
      },
      autoRefine
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#e4e1e7] flex flex-col justify-between selection:bg-[#ff479b] selection:text-white pb-32 relative">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-[#ff479b]/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-[#00e475]/10 rounded-full blur-[120px]" />
      </div>

      {/* Top Header - Exact match with screenshot */}
      <header className="relative z-10 flex justify-between items-center w-full px-4 sm:px-6 py-3.5 sticky top-0 bg-[#131317]/80 backdrop-blur-xl border-b border-white/10">
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-[#1F1F29] text-[#ffb0ca] transition-colors group"
        >
          <X size={22} className="group-hover:scale-90 transition-transform" />
        </button>

        <div className="flex flex-col items-center">
          <h1 className="text-lg sm:text-xl font-bold text-[#ff479b] tracking-tight">
            Feedback del guion
          </h1>
          <span className="text-xs font-semibold text-[#e2bdc7] mt-0.5">2/2</span>
        </div>

        <div className="w-11 h-11" /> {/* Spacer for optical centering */}
      </header>

      {/* Main Form Content - Exact recreation of screenshot */}
      <main className="relative z-10 px-4 sm:px-6 pt-6 max-w-xl mx-auto w-full flex flex-col gap-6">
        {script && (
          <div className="text-center">
            <span className="text-xs text-[#e2bdc7]/60 uppercase tracking-wider font-semibold">Evaluando:</span>
            <h3 className="text-sm font-bold text-white mt-0.5 line-clamp-1">"{script.title}"</h3>
          </div>
        )}

        {/* Rating Section Card */}
        <section className="bg-[#1f1f23] rounded-2xl p-6 flex flex-col items-center gap-4 soft-shadow border border-white/5">
          <h2 className="text-lg sm:text-xl font-bold text-white text-center">
            ¿Qué te pareció el guion?
          </h2>

          <div className="flex gap-2 text-4xl" id="star-rating">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = (hoverRating || rating) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125 active:scale-95 focus:outline-none"
                  aria-label={`Calificar con ${star} estrellas`}
                >
                  <Star
                    size={36}
                    className={`transition-colors ${
                      active
                        ? 'text-[#ff479b] fill-[#ff479b] drop-shadow-[0_0_10px_rgba(255,71,155,0.5)]'
                        : 'text-[#e2bdc7]/40 hover:text-[#ffb0ca]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-[#e2bdc7]/80">
            {rating === 5 && '¡Excelente! Listo para grabar 🚀'}
            {rating === 4 && 'Muy bueno, con detalles a pulir ✨'}
            {rating === 3 && 'Aceptable, necesita más impacto 💡'}
            {rating === 2 && 'Flojo, requiere reestructuración ⚠️'}
            {rating === 1 && 'No me gustó, empezar de nuevo 🔄'}
          </span>
        </section>

        {/* Improvement Chips Section */}
        <section className="flex flex-col gap-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            ¿Qué mejorarías?
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {improvementOptions.map((option) => {
              const isSelected = selectedChips.includes(option);
              return (
                <button
                  key={option}
                  onClick={() => toggleChip(option)}
                  className={`text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#ff479b] bg-[#ff479b]/15 text-[#ff479b] shadow-[0_0_12px_rgba(255,71,155,0.2)]'
                      : 'border-white/10 bg-[#131317] text-[#e2bdc7] hover:border-[#ff479b]/50'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </section>

        {/* Additional Comments Textarea */}
        <section className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-[#e2bdc7]" htmlFor="comments">
            Comentarios adicionales
          </label>
          <textarea
            id="comments"
            rows={4}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Escribe tus comentarios aquí..."
            className="w-full bg-[#1f1f23] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder:text-[#e2bdc7]/40 focus:border-[#ff479b] focus:ring-1 focus:ring-[#ff479b] focus:outline-none transition-all resize-none"
          />
        </section>

        {/* AI Auto-Refine Toggle */}
        <div className="flex items-center justify-between p-3.5 bg-[#15151D] border border-white/10 rounded-2xl">
          <div className="flex items-center gap-2.5">
            <Sparkles size={18} className="text-[#00e475]" />
            <div className="text-xs">
              <span className="font-bold text-white block">Reoptimizar guion con IA automáticamente</span>
              <span className="text-[#e2bdc7]/60">Aplicará tus sugerencias al instante</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={autoRefine}
            onChange={(e) => setAutoRefine(e.target.checked)}
            className="w-5 h-5 accent-[#ff479b] rounded cursor-pointer"
          />
        </div>
      </main>

      {/* Floating Action Area - Exact match with screenshot */}
      <div className="fixed bottom-0 left-0 w-full p-4 pb-6 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/90 to-transparent flex justify-center z-40">
        <button
          onClick={handleSubmit}
          className="w-full max-w-md bg-[#ff479b] hover:bg-[#ff479b]/90 text-white font-semibold text-base py-4 rounded-full shadow-[0px_10px_30px_rgba(255,71,155,0.4)] transition-all hover:scale-[0.98] active:scale-95 flex items-center justify-center gap-2"
        >
          <span>Enviar feedback</span>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
