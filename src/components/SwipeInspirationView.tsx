import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { Heart, X, Sparkles, MessageCircle, Share2, Eye, Flame, BookmarkCheck, Wand2, RefreshCw } from 'lucide-react';
import { InspirationCard } from '../types';

interface SwipeInspirationViewProps {
  feed: InspirationCard[];
  onSelectIdeaToScript: (card: InspirationCard) => void;
  onShowToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

export const SwipeInspirationView: React.FC<SwipeInspirationViewProps> = ({
  feed,
  onSelectIdeaToScript,
  onShowToast,
}) => {
  const [cards, setCards] = useState<InspirationCard[]>(feed);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [savedCount, setSavedCount] = useState(0);

  const filteredCards = selectedCategory === 'Todos'
    ? cards
    : cards.filter(c => c.niche === selectedCategory);

  const activeCard = filteredCards[currentIndex % (filteredCards.length || 1)];

  // Motion values for swipe gestures
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.4, 0.9, 1, 0.9, 0.4]);
  const likeBadgeOpacity = useTransform(x, [20, 100], [0, 1]);
  const skipBadgeOpacity = useTransform(x, [-100, -20], [1, 0]);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!activeCard) return;

    if (direction === 'right') {
      setSavedCount(prev => prev + 1);
      onShowToast(`¡Guardado en inspiración! "${activeCard.title}"`, 'success');
    } else {
      onShowToast(`Descartado`, 'info');
    }

    // Advance to next card
    setCurrentIndex(prev => prev + 1);
    x.set(0);
  };

  const handleResetFeed = () => {
    setCurrentIndex(0);
    setCards(feed);
    onShowToast('Feed de inspiración actualizado', 'info');
  };

  const categories = ['Todos', 'Belleza', 'Moda', 'Fitness', 'Lifestyle', 'Emprendimiento'];

  return (
    <div className="w-full flex flex-col items-center justify-start min-h-[calc(100vh-140px)] px-4 pt-2 pb-24 overflow-hidden relative">
      {/* Category Pills Header */}
      <div className="w-full max-w-md flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#ff479b] text-white shadow-[0_4px_14px_rgba(255,71,155,0.4)]'
                : 'bg-[#15151D] text-[#e2bdc7] border border-white/10 hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Swipe Deck Container */}
      <div className="relative w-full max-w-sm h-[520px] sm:h-[560px] flex items-center justify-center my-2 select-none">
        <AnimatePresence mode="popLayout">
          {activeCard ? (
            <motion.div
              key={`${activeCard.id}-${currentIndex}`}
              style={{ x, rotate, opacity }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_e, info) => {
                if (info.offset.x > 90) {
                  handleSwipe('right');
                } else if (info.offset.x < -90) {
                  handleSwipe('left');
                }
              }}
              initial={{ scale: 0.92, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 w-full h-full bg-[#15151D] rounded-[24px] overflow-hidden soft-shadow border border-white/10 flex flex-col cursor-grab active:cursor-grabbing group"
            >
              {/* Background Video / Image Preview */}
              <div 
                className="w-full h-full bg-cover bg-center relative"
                style={{ backgroundImage: `url(${activeCard.videoThumb})` }}
              >
                {/* Visual Gradient Overlay for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-black/40 to-transparent"></div>

                {/* Top Badge: Swipe de Inspiración & Views count */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 text-xs text-[#ffb0ca]">
                    <Flame size={14} className="text-[#ff479b]" />
                    <span className="font-semibold">Swipe de Inspiración</span>
                  </div>

                  <span className="bg-[#ff479b]/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    {activeCard.views}
                  </span>
                </div>

                {/* Gesture Feedback Indicators */}
                <motion.div
                  style={{ opacity: likeBadgeOpacity }}
                  className="absolute top-16 right-6 z-20 rotate-12 border-2 border-[#00e475] bg-[#00e475]/20 backdrop-blur-md text-[#00e475] px-4 py-1.5 rounded-xl font-extrabold text-xl tracking-wider uppercase pointer-events-none"
                >
                  GUARDAR ❤️
                </motion.div>

                <motion.div
                  style={{ opacity: skipBadgeOpacity }}
                  className="absolute top-16 left-6 z-20 -rotate-12 border-2 border-[#ff4b4b] bg-[#ff4b4b]/20 backdrop-blur-md text-[#ff4b4b] px-4 py-1.5 rounded-xl font-extrabold text-xl tracking-wider uppercase pointer-events-none"
                >
                  PASAR ✖
                </motion.div>

                {/* Right Side Social Floating Stats */}
                <div className="absolute right-3.5 bottom-28 flex flex-col items-center gap-3 z-10">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-[#ff479b] transition-colors">
                      <Heart size={18} fill="#ff479b" className="text-[#ff479b]" />
                    </div>
                    <span className="text-[11px] font-bold text-white mt-0.5">{activeCard.likes}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                      <MessageCircle size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-white mt-0.5">{activeCard.comments}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                      <Share2 size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-white mt-0.5">{activeCard.shares}</span>
                  </div>
                </div>

                {/* Bottom Content Overlay: Creator & Hook info */}
                <div className="absolute bottom-4 left-4 right-16 z-10 flex flex-col gap-2">
                  {/* Creator row */}
                  <div className="flex items-center gap-2.5">
                    <div 
                      className="w-10 h-10 rounded-full bg-[#1F1F29] border-2 border-[#ff479b] overflow-hidden bg-cover bg-center shrink-0 shadow-md"
                      style={{ backgroundImage: `url(${activeCard.creatorAvatar})` }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white leading-tight">
                        {activeCard.creatorHandle}
                      </span>
                      <span className="text-[11px] text-[#e2bdc7]/80">{activeCard.creatorName}</span>
                    </div>
                  </div>

                  {/* Title & Hook */}
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg text-white leading-snug drop-shadow-md">
                      {activeCard.title}
                    </h3>
                    <p className="text-xs text-[#e2bdc7] italic line-clamp-2 mt-1">
                      {activeCard.hookQuote}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {activeCard.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/10 text-[11px] font-medium text-[#c7c5d0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Quick AI Convert CTA */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIdeaToScript(activeCard);
                    }}
                    className="mt-2 w-full py-2 px-3 rounded-full bg-[#ff479b]/90 hover:bg-[#ff479b] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-[0_4px_15px_rgba(255,71,155,0.4)] active:scale-95 transition-all"
                  >
                    <Wand2 size={14} />
                    <span>Crear guion con esta idea</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center p-8 bg-[#15151D] rounded-3xl border border-white/10 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#ff479b]/20 flex items-center justify-center text-[#ff479b]">
                <Sparkles size={32} />
              </div>
              <h3 className="text-lg font-bold text-white">¡Has visto todas las ideas!</h3>
              <p className="text-xs text-[#e2bdc7]">Has guardado {savedCount} conceptos creativos.</p>
              <button
                onClick={handleResetFeed}
                className="px-6 py-2.5 bg-[#ff479b] text-white rounded-full text-sm font-semibold flex items-center gap-2"
              >
                <RefreshCw size={16} />
                <span>Reiniciar Feed</span>
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Swipe Control Action Buttons */}
      <div className="w-full max-w-sm flex items-center justify-center gap-8 mt-3 z-20">
        {/* Skip / Dislike */}
        <button
          onClick={() => handleSwipe('left')}
          className="w-14 h-14 rounded-full bg-[#1F1F29] border border-white/10 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform text-[#c7c5d0] hover:text-[#ff4b4b] hover:border-[#ff4b4b]/30"
          title="Pasar idea (Deslizar a la izquierda)"
        >
          <X size={28} />
        </button>

        {/* Generate / Transform */}
        <button
          onClick={() => {
            if (activeCard) onSelectIdeaToScript(activeCard);
          }}
          className="w-12 h-12 rounded-full bg-[#15151D] border border-[#ff479b]/40 flex items-center justify-center text-[#ffb0ca] shadow-md hover:scale-105 active:scale-95 transition-all"
          title="Generar Guion Inmediato"
        >
          <Sparkles size={20} className="text-[#ff479b]" />
        </button>

        {/* Like / Save */}
        <button
          onClick={() => handleSwipe('right')}
          className="w-14 h-14 rounded-full bg-[#ff479b] flex items-center justify-center shadow-[0_10px_30px_rgba(255,71,155,0.45)] hover:scale-110 active:scale-95 transition-transform text-white"
          title="Guardar idea (Deslizar a la derecha)"
        >
          <Heart size={28} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};
