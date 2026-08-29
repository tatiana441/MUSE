import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Copy, Check, Download, Share2, Play, MessageSquarePlus, RefreshCw, Layers } from 'lucide-react';
import { ScriptItem } from '../types';

interface OptimizedScriptViewProps {
  script: ScriptItem;
  onBack: () => void;
  onOpenFeedback: (script: ScriptItem) => void;
  onOpenTeleprompter: (script: ScriptItem) => void;
  onShowToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  onRegenerateSection?: (section: 'hook' | 'body' | 'cta') => void;
}

export const OptimizedScriptView: React.FC<OptimizedScriptViewProps> = ({
  script,
  onBack,
  onOpenFeedback,
  onOpenTeleprompter,
  onShowToast,
}) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [selectedHookIndex, setSelectedHookIndex] = useState<number>(0);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  const allHooks = [script.hook.text, ...(script.hook.alternatives || [])];
  const currentHook = allHooks[selectedHookIndex] || script.hook.text;

  const handleCopyText = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    onShowToast(`¡${sectionName} copiado al portapapeles!`, 'success');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleCopyFullScript = () => {
    const fullScript = `🎬 GUION: ${script.title}\n\n📌 GANCHO (0-3s):\n${currentHook}\n\n📝 DESARROLLO:\n${script.body.text}\n\n📣 LLAMADO A LA ACCIÓN:\n${script.cta.text}\n\n🏷️ HASHTAGS:\n${(script.hashtags || []).join(' ')}`;
    navigator.clipboard.writeText(fullScript);
    onShowToast('¡Guion completo copiado con éxito!', 'success');
  };

  const handleDownloadTxt = () => {
    const fullScript = `==============================\n🎬 MUSE - GUION OPTIMIZADO\n==============================\nTítulo: ${script.title}\nNicho: ${script.niche}\nDuración estimada: ${script.durationEst || '40s'}\n\n[GANCHO / HOOK (0-3 Segundos)]\n${currentHook}\n\n[DESARROLLO]\n${script.body.text}\n\n[LLAMADO A LA ACCIÓN (CTA)]\n${script.cta.text}\n\nHashtags sugeridos:\n${(script.hashtags || []).join(' ')}\n\nGenerado con MUSE AI Studio.`;
    
    const blob = new Blob([fullScript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${script.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_guion.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setShowExportModal(false);
    onShowToast('¡Archivo de guion descargado!', 'success');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#e4e1e7] flex flex-col selection:bg-[#ff479b] selection:text-white pb-36 relative">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-[#ff479b]/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-[#00e475]/10 rounded-full blur-[120px]" />
      </div>

      {/* Top Header - Exact match with screenshot */}
      <header className="relative z-10 flex justify-between items-center w-full px-4 sm:px-6 py-3.5 border-b border-white/10 glass-panel">
        <button
          onClick={onBack}
          aria-label="Volver"
          className="text-[#e2bdc7] hover:text-[#ffb0ca] transition-colors flex items-center justify-center w-11 h-11 rounded-full hover:bg-[#1F1F29]"
        >
          <ArrowLeft size={22} />
        </button>

        <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Guion optimizado
        </h1>

        <button
          onClick={() => onOpenFeedback(script)}
          className="text-[#e2bdc7] hover:text-[#ff479b] flex items-center justify-center w-11 h-11 rounded-full hover:bg-[#1F1F29]"
          title="Dar feedback"
        >
          <MessageSquarePlus size={20} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 px-4 sm:px-6 py-6 max-w-[800px] mx-auto w-full flex flex-col gap-6">
        {/* Header Info */}
        <div className="flex flex-col gap-2">
          {/* Sparkle Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#00a754]/20 text-[#00e475] px-3 py-1 rounded-full border border-[#00e475]/30 shadow-[0_0_15px_rgba(0,228,117,0.15)] text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-[#00e475]" />
              <span>Optimizado</span>
            </span>

            {script.durationEst && (
              <span className="text-xs text-[#e2bdc7]/60 font-medium">
                ⏱ {script.durationEst} aprox.
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            {script.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#e2bdc7]/70">
            {script.summary}
          </p>
        </div>

        {/* Content Sections */}
        <div className="flex flex-col gap-4">
          {/* Hook Card - Exact recreation */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold text-[#ffb0ca] uppercase tracking-wider">
                  Gancho (Hook)
                </h3>
                {allHooks.length > 1 && (
                  <span className="text-[10px] bg-[#1F1F29] px-2 py-0.5 rounded-full text-[#e2bdc7]">
                    Opción {selectedHookIndex + 1}/{allHooks.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                {allHooks.length > 1 && (
                  <button
                    onClick={() => setSelectedHookIndex((prev) => (prev + 1) % allHooks.length)}
                    className="text-[#e2bdc7]/60 hover:text-[#ffb0ca] p-1 text-xs flex items-center gap-1"
                    title="Alternar gancho"
                  >
                    <RefreshCw size={14} />
                  </button>
                )}

                <button
                  onClick={() => handleCopyText(currentHook, 'Gancho')}
                  aria-label="Copiar sección"
                  className="text-[#e2bdc7] hover:text-[#ff479b] p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {copiedSection === 'Gancho' ? (
                    <Check size={18} className="text-[#00e475]" />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
              </div>
            </div>

            <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
              {currentHook}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {(script.hook.tags || ["Atención", "0-3 Segundos"]).map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-block px-2.5 py-1 rounded-md bg-[#353439] text-[#e2bdc7] text-[11px] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Desarrollo Card - Left fuchsia border accent */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all group relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ff479b]"></div>
            
            <div className="flex justify-between items-start mb-2 pl-3">
              <h3 className="text-xs font-bold text-[#e2bdc7] uppercase tracking-wider">
                Desarrollo
              </h3>

              <button
                onClick={() => handleCopyText(script.body.text, 'Desarrollo')}
                aria-label="Copiar sección"
                className="text-[#e2bdc7] hover:text-[#ff479b] p-1.5 rounded-lg hover:bg-white/5 transition-colors"
              >
                {copiedSection === 'Desarrollo' ? (
                  <Check size={18} className="text-[#00e475]" />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            </div>

            <div className="pl-3">
              <p className="text-base sm:text-lg text-white leading-relaxed">
                {script.body.text}
              </p>

              {/* Optional Step breakdown if available */}
              {script.body.steps && script.body.steps.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-1 gap-2.5">
                  {script.body.steps.map((st) => (
                    <div key={st.step} className="flex items-start gap-2.5 bg-[#1F1F29]/60 p-2.5 rounded-xl border border-white/5">
                      <span className="w-6 h-6 rounded-full bg-[#ff479b]/20 text-[#ff479b] font-bold text-xs flex items-center justify-center shrink-0">
                        {st.step}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">{st.title}</div>
                        <div className="text-xs text-[#e2bdc7]/80">{st.content}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Llamado a la acción (CTA) Card - Pink border and gradient text */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all group border border-[#ff479b]/30">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xs font-bold text-[#ffb0ca] uppercase tracking-wider">
                Llamado a la acción
              </h3>

              <button
                onClick={() => handleCopyText(script.cta.text, 'CTA')}
                aria-label="Copiar sección"
                className="text-[#e2bdc7] hover:text-[#ff479b] p-1.5 rounded-lg hover:bg-white/5 transition-colors"
              >
                {copiedSection === 'CTA' ? (
                  <Check size={18} className="text-[#00e475]" />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            </div>

            <p className="text-base sm:text-lg font-bold text-gradient leading-relaxed">
              {script.cta.text}
            </p>
          </div>

          {/* Hashtags section */}
          {script.hashtags && script.hashtags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {script.hashtags.map((h, i) => (
                <span key={i} className="text-xs text-[#ffb0ca] bg-[#15151D] px-3 py-1 rounded-full border border-white/5">
                  {h}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quick Tools Row (Teleprompter / Practice) */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#15151D] border border-white/10 mt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ff479b]/15 text-[#ff479b] flex items-center justify-center shrink-0">
              <Play size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Teleprompter de Ensayo</div>
              <div className="text-xs text-[#e2bdc7]/70">Lee a ritmo natural frente a la cámara</div>
            </div>
          </div>

          <button
            onClick={() => onOpenTeleprompter(script)}
            className="px-4 py-2 rounded-full bg-[#1F1F29] hover:bg-[#ff479b]/20 text-[#ffb0ca] border border-[#ff479b]/30 text-xs font-semibold transition-all hover:scale-105"
          >
            Abrir Teleprompter
          </button>
        </div>
      </main>

      {/* Sticky Bottom Action Bar - Exact match with screenshot */}
      <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-5 glass-panel border-t border-white/10 z-40 bg-[#131317]/95 backdrop-blur-2xl">
        <div className="max-w-[800px] mx-auto flex gap-4 items-center">
          {/* Primary Action Button: Exportar guion */}
          <button
            onClick={() => setShowExportModal(true)}
            className="flex-1 bg-[#ff479b] hover:bg-[#ff479b]/90 text-white font-semibold text-sm sm:text-base py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(255,71,155,0.4)] hover:shadow-[0_6px_22px_rgba(255,71,155,0.3)] active:scale-[0.98] min-h-[48px]"
          >
            <Download size={20} />
            <span>Exportar guion</span>
          </button>

          {/* Secondary Action: Copy Full Script Icon Button */}
          <button
            onClick={handleCopyFullScript}
            aria-label="Copiar todo"
            className="w-12 sm:w-14 h-12 sm:h-14 bg-[#1F1F29] text-white hover:text-[#ff479b] hover:border-[#ff479b] border border-white/10 rounded-full flex items-center justify-center transition-colors shrink-0 shadow-md active:scale-95"
            title="Copiar todo el guion"
          >
            <Copy size={22} />
          </button>
        </div>
      </div>

      {/* Export Options Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#15151D] border border-white/10 rounded-3xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4">
            <h3 className="text-xl font-bold text-white">Exportar guion</h3>
            <p className="text-xs text-[#e2bdc7]">
              Elige cómo deseas utilizar este guion para tu producción:
            </p>

            <div className="flex flex-col gap-2.5 my-2">
              <button
                onClick={handleCopyFullScript}
                className="w-full p-3.5 bg-[#1F1F29] hover:bg-[#ff479b]/20 border border-white/10 rounded-2xl flex items-center justify-between text-left transition-all"
              >
                <div className="flex items-center gap-3">
                  <Copy size={20} className="text-[#ff479b]" />
                  <div>
                    <div className="text-sm font-semibold text-white">Copiar al portapapeles</div>
                    <div className="text-xs text-[#e2bdc7]/60">Para pegar en CapCut, Notion o notas</div>
                  </div>
                </div>
              </button>

              <button
                onClick={handleDownloadTxt}
                className="w-full p-3.5 bg-[#1F1F29] hover:bg-[#ff479b]/20 border border-white/10 rounded-2xl flex items-center justify-between text-left transition-all"
              >
                <div className="flex items-center gap-3">
                  <Download size={20} className="text-[#00e475]" />
                  <div>
                    <div className="text-sm font-semibold text-white">Descargar archivo .txt</div>
                    <div className="text-xs text-[#e2bdc7]/60">Guardar copia de seguridad limpia</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowExportModal(false);
                  onOpenTeleprompter(script);
                }}
                className="w-full p-3.5 bg-[#1F1F29] hover:bg-[#ff479b]/20 border border-white/10 rounded-2xl flex items-center justify-between text-left transition-all"
              >
                <div className="flex items-center gap-3">
                  <Play size={20} className="text-[#ffb0ca]" />
                  <div>
                    <div className="text-sm font-semibold text-white">Enviar a Teleprompter</div>
                    <div className="text-xs text-[#e2bdc7]/60">Ensayar y grabar en tiempo real</div>
                  </div>
                </div>
              </button>
            </div>

            <button
              onClick={() => setShowExportModal(false)}
              className="w-full py-3 bg-white/5 hover:bg-white/10 text-white rounded-full text-xs font-semibold transition-colors mt-1"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
