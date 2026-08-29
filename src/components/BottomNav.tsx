import React from 'react';
import { Compass, Film, PlusCircle, User, MessageSquareHeart } from 'lucide-react';
import { ActiveScreen } from '../types';

interface BottomNavProps {
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  onOpenGenerator: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  onNavigate,
  onOpenGenerator,
}) => {
  // Hide bottom bar in focused single-task views when requested, but keep available for quick exploration
  if (activeScreen === 'feedback') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#131317]/90 backdrop-blur-2xl border-t border-white/10 px-4 py-2 sm:py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-[600px] mx-auto flex items-center justify-around">
        {/* Inspiración (Swipe Feed) */}
        <button
          onClick={() => onNavigate('swipe')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            activeScreen === 'swipe'
              ? 'text-[#ff479b] scale-110 font-bold'
              : 'text-[#c7c5d0]/50 hover:text-[#ffb0ca]'
          }`}
          title="Swipe de Inspiración"
        >
          <Compass size={24} className={activeScreen === 'swipe' ? 'stroke-[2.5]' : 'stroke-[1.7]'} />
          <span className="text-[10px] mt-1 tracking-tight">Inspiración</span>
        </button>

        {/* Tus guiones */}
        <button
          onClick={() => onNavigate('scripts')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            activeScreen === 'scripts' || activeScreen === 'script-detail'
              ? 'text-[#ff479b] scale-110 font-bold'
              : 'text-[#c7c5d0]/50 hover:text-[#ffb0ca]'
          }`}
          title="Tus guiones"
        >
          <Film size={24} className={activeScreen === 'scripts' || activeScreen === 'script-detail' ? 'stroke-[2.5]' : 'stroke-[1.7]'} />
          <span className="text-[10px] mt-1 tracking-tight">Guiones</span>
        </button>

        {/* Center Quick Generate */}
        <button
          onClick={onOpenGenerator}
          className="flex flex-col items-center justify-center p-1 group"
          title="Generar Nuevo Guion"
        >
          <div className="w-12 h-12 -mt-4 rounded-full bg-gradient-to-tr from-[#b90067] via-[#ff479b] to-[#ffb0ca] flex items-center justify-center text-white shadow-[0_8px_20px_rgba(255,71,155,0.4)] group-hover:scale-105 group-active:scale-95 transition-all">
            <PlusCircle size={26} className="text-white" />
          </div>
          <span className="text-[10px] mt-0.5 text-[#ffb0ca] font-semibold">Crear</span>
        </button>

        {/* Feedback / Review */}
        <button
          onClick={() => onNavigate('feedback')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            activeScreen === 'feedback'
              ? 'text-[#ff479b] scale-110 font-bold'
              : 'text-[#c7c5d0]/50 hover:text-[#ffb0ca]'
          }`}
          title="Feedback del guion"
        >
          <MessageSquareHeart size={24} className={activeScreen === 'feedback' ? 'stroke-[2.5]' : 'stroke-[1.7]'} />
          <span className="text-[10px] mt-1 tracking-tight">Feedback</span>
        </button>

        {/* Onboarding / Perfil */}
        <button
          onClick={() => onNavigate('onboarding')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
            activeScreen === 'onboarding'
              ? 'text-[#ff479b] scale-110 font-bold'
              : 'text-[#c7c5d0]/50 hover:text-[#ffb0ca]'
          }`}
          title="Tu Perfil y Nicho"
        >
          <User size={24} className={activeScreen === 'onboarding' ? 'stroke-[2.5]' : 'stroke-[1.7]'} />
          <span className="text-[10px] mt-1 tracking-tight">Perfil</span>
        </button>
      </div>
    </nav>
  );
};
