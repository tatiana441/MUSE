import React, { useState } from 'react';
import { X, Sparkles, Wand2, Clock, Globe, Target, Flame } from 'lucide-react';
import { ScriptItem, NicheType } from '../types';

interface ScriptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScriptGenerated: (script: ScriptItem) => void;
  defaultTopic?: string;
  defaultNiche?: string;
  onShowToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

export const ScriptGeneratorModal: React.FC<ScriptGeneratorModalProps> = ({
  isOpen,
  onClose,
  onScriptGenerated,
  defaultTopic = '',
  defaultNiche = 'Belleza',
  onShowToast,
}) => {
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [niche, setNiche] = useState<string>(defaultNiche);
  const [tone, setTone] = useState<string>('Cercano y dinámico');
  const [duration, setDuration] = useState<string>('30-45s');
  const [platform, setPlatform] = useState<string>('TikTok / Reels');
  const [goal, setGoal] = useState<string>('Retención y viralidad');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  if (!isOpen) return null;

  const quickPrompts = [
    '3 errores que arruinan tu rutina',
    'Cómo lograr resultados en 7 días sin gastar de más',
    'La regla del 80/20 explicada en 30 segundos',
    'El producto/método viral que realmente vale la pena',
    'Lo que nadie te cuenta sobre empezar desde cero',
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) {
      onShowToast('Por favor escribe un tema para el guion.', 'error');
      return;
    }

    setIsGenerating(true);
    onShowToast('Generando guion optimizado con IA...', 'info');

    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          niche,
          tone,
          duration,
          platform,
          goal,
        }),
      });

      const data = await response.json();

      if (data.success && data.script) {
        const newScript: ScriptItem = {
          id: `script-${Date.now()}`,
          title: data.script.title || topic,
          summary: data.script.summary || `Guion optimizado sobre ${topic}`,
          niche: niche,
          status: 'borrador',
          updatedAt: 'Recién creado',
          durationEst: data.script.durationEst || duration,
          hook: {
            text: data.script.hook,
            tags: data.script.hookTags || ['Atención', '0-3 Segundos'],
            alternatives: data.script.hookAlternatives || [],
          },
          body: {
            text: data.script.body,
            steps: data.script.bodySteps || [],
          },
          cta: {
            text: data.script.cta,
            alternatives: data.script.ctaAlternatives || [],
          },
          hashtags: data.script.hashtags || [`#${niche.replace(/\s+/g, '')}`, '#ViralTips'],
        };

        onScriptGenerated(newScript);
        onShowToast('¡Guion optimizado generado con éxito!', 'success');
        onClose();
      } else {
        throw new Error(data.error || 'Error en respuesta');
      }
    } catch (err) {
      console.error(err);
      onShowToast('Error al conectar con el asistente de IA. Usando plantilla inteligente.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#15151D] border border-white/10 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#e2bdc7] hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#ff479b]/20 flex items-center justify-center text-[#ff479b]">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Generar nuevo guion optimizado
            </h2>
            <p className="text-xs text-[#e2bdc7]">
              Crea un gancho irresistible, desarrollo fluido y llamado a la acción.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          {/* Topic / Idea Input */}
          <div>
            <label className="text-xs font-semibold text-white mb-1.5 flex items-center justify-between">
              <span>Tema o idea principal del video *</span>
              <span className="text-[#e2bdc7]/60 font-normal text-[11px]">Obligatorio</span>
            </label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Ej: 3 pasos para una piel glow usando ácido hialurónico..."
              className="w-full bg-[#1F1F29] border border-white/10 rounded-2xl p-3.5 text-sm text-white placeholder:text-[#e2bdc7]/40 focus:border-[#ff479b] focus:ring-1 focus:ring-[#ff479b] outline-none transition-all resize-none"
            />
          </div>

          {/* Quick Prompts Suggestions */}
          <div>
            <span className="text-[11px] font-semibold text-[#e2bdc7]/70 mb-1.5 block">
              💡 Ideas rápidas de ganchos virales:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTopic(p)}
                  className="text-[11px] bg-[#1F1F29] hover:bg-[#ff479b]/15 text-[#e2bdc7] hover:text-[#ffb0ca] border border-white/5 rounded-full px-3 py-1 transition-all"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Settings: Niche, Tone, Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {/* Niche */}
            <div>
              <label className="text-xs font-semibold text-white mb-1 block">Nicho</label>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full bg-[#1F1F29] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-[#ff479b] outline-none"
              >
                <option value="Belleza">Belleza y Skincare</option>
                <option value="Moda">Moda y Estilo</option>
                <option value="Fitness">Fitness y Salud</option>
                <option value="Lifestyle">Lifestyle y Hábitos</option>
                <option value="Nutrición">Nutrición y Recetas</option>
                <option value="Emprendimiento">Emprendimiento y Negocios</option>
                <option value="Tecnología">Tecnología y AI</option>
              </select>
            </div>

            {/* Tone */}
            <div>
              <label className="text-xs font-semibold text-white mb-1 block">Tono</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-[#1F1F29] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-[#ff479b] outline-none"
              >
                <option value="Cercano y dinámico">Cercano y dinámico</option>
                <option value="Enérgico y motivador">Enérgico y motivador</option>
                <option value="Educativo y paso a paso">Educativo y paso a paso</option>
                <option value="Storytelling emocional">Storytelling emocional</option>
                <option value="Polémico y disruptivo">Polémico y disruptivo</option>
              </select>
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-semibold text-white mb-1 block">Duración</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-[#1F1F29] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-[#ff479b] outline-none"
              >
                <option value="15-20s">15 - 20s (Ultracorto)</option>
                <option value="30-45s">30 - 45s (Estándar viral)</option>
                <option value="60s">60s (Explicativo)</option>
                <option value="90s+">90s+ (Profundo)</option>
              </select>
            </div>

            {/* Target Platform */}
            <div>
              <label className="text-xs font-semibold text-white mb-1 block">Plataforma</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[#1F1F29] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-[#ff479b] outline-none"
              >
                <option value="TikTok">TikTok</option>
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="TikTok / Reels">TikTok & Reels</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-[#e2bdc7] text-xs font-semibold transition-colors"
          >
            Cancelar
          </button>

          <button
            type="button"
            disabled={isGenerating || !topic.trim()}
            onClick={handleGenerate}
            className="flex-1 bg-[#ff479b] hover:bg-[#ff479b]/90 disabled:opacity-50 text-white font-semibold text-sm py-3.5 px-6 rounded-full flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,71,155,0.4)] transition-all hover:scale-[1.02] active:scale-95"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generando con Gemini...</span>
              </>
            ) : (
              <>
                <Wand2 size={18} />
                <span>Generar guion ahora</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
