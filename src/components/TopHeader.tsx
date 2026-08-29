import React from 'react';
import { Menu, Bell, Sparkles, Smartphone, Monitor } from 'lucide-react';
import { ActiveScreen } from '../types';

interface TopHeaderProps {
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  isMobileDeviceView: boolean;
  onToggleDeviceView: () => void;
  onOpenGenerator: () => void;
  notificationCount: number;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeScreen,
  onNavigate,
  isMobileDeviceView,
  onToggleDeviceView,
  onOpenGenerator,
  notificationCount,
}) => {
  // If we are in transactional sub-screens like Guion Optimizado or Feedback, those have their own focused top bar matching the screenshot
  if (activeScreen === 'script-detail' || activeScreen === 'feedback' || activeScreen === 'onboarding') {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full glass-header px-4 sm:px-6 py-3 transition-all">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        {/* Left actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('onboarding')}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#ffb0ca] hover:bg-[#1F1F29] transition-colors"
            title="Ajustes de Creador / Onboarding"
          >
            <Menu size={22} />
          </button>
          
          <div className="hidden sm:flex items-center gap-1.5 bg-[#15151D] border border-white/10 rounded-full px-3 py-1 text-xs text-[#e2bdc7]">
            <span className="w-2 h-2 rounded-full bg-[#00e475] animate-pulse"></span>
            <span>Estudio IA Activo</span>
          </div>
        </div>

        {/* Brand Center */}
        <div 
          onClick={() => onNavigate('scripts')}
          className="cursor-pointer select-none text-center flex flex-col items-center"
        >
          <span className="font-extrabold text-2xl sm:text-3xl tracking-tight text-[#ff479b] hover:opacity-90 transition-opacity">
            MUSE
          </span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick AI Script generator button */}
          <button
            onClick={onOpenGenerator}
            className="hidden sm:flex items-center gap-1.5 bg-[#ff479b]/15 hover:bg-[#ff479b]/25 border border-[#ff479b]/30 text-[#ffb0ca] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all hover:scale-105"
          >
            <Sparkles size={14} className="text-[#ff479b]" />
            <span>Crear con IA</span>
          </button>

          {/* Toggle Device Simulation View (Desktop frame / Responsive) */}
          <button
            onClick={onToggleDeviceView}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isMobileDeviceView
                ? 'bg-[#ff479b] text-white border-[#ff479b]'
                : 'bg-[#15151D] text-[#e2bdc7] border-white/10 hover:border-white/20'
            }`}
            title="Alternar vista previa de teléfono / pantalla completa"
          >
            {isMobileDeviceView ? <Smartphone size={14} /> : <Monitor size={14} />}
            <span>{isMobileDeviceView ? 'Vista Móvil' : 'Vista Web'}</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => onNavigate('scripts')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#ffb0ca] hover:bg-[#1F1F29] transition-colors"
              title="Notificaciones"
            >
              <Bell size={22} />
              {notificationCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#ff479b] rounded-full ring-2 ring-[#0B0B0F]"></span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
