import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, Sparkles, Wand2 } from 'lucide-react';
import { CreatorProfile, NicheType } from '../types';

interface OnboardingViewProps {
  profile: CreatorProfile;
  onSaveProfile: (profile: CreatorProfile) => void;
  onComplete: () => void;
  onShowToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  profile,
  onSaveProfile,
  onComplete,
  onShowToast,
}) => {
  const [step, setStep] = useState<number>(1);
  const totalSteps = 5;

  const [selectedNiche, setSelectedNiche] = useState<NicheType | string>(profile.niche || 'Belleza');
  const [customNiche, setCustomNiche] = useState<string>('');
  
  const [selectedPlatform, setSelectedPlatform] = useState<'TikTok' | 'Instagram Reels' | 'YouTube Shorts' | 'Todas'>(
    profile.preferredPlatform || 'TikTok'
  );
  
  const [selectedGoal, setSelectedGoal] = useState<string>(
    profile.goal || 'Crecer en seguidores y viralidad'
  );
  
  const [selectedTone, setSelectedTone] = useState<string>(
    profile.tone || 'Cercano, dinámico y estético'
  );
  
  const [selectedExperience, setSelectedExperience] = useState<string>(
    profile.experienceLevel || 'Intermedio'
  );

  const niches: NicheType[] = [
    'Belleza',
    'Moda',
    'Fitness',
    'Lifestyle',
    'Nutrición',
    'Emprendimiento',
    'Otro',
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(prev => prev + 1);
    } else {
      // Complete onboarding
      const updatedProfile: CreatorProfile = {
        ...profile,
        niche: selectedNiche === 'Otro' && customNiche.trim() ? customNiche : selectedNiche,
        preferredPlatform: selectedPlatform,
        goal: selectedGoal,
        tone: selectedTone,
        experienceLevel: selectedExperience,
        onboardingCompleted: true,
      };
      onSaveProfile(updatedProfile);
      onShowToast('¡Perfil de creador guardado con éxito! Tus guiones se personalizarán a tu estilo.', 'success');
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#e4e1e7] flex flex-col justify-between px-4 sm:px-6 pt-6 pb-28 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-[#ff479b]/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-[#00e475]/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Form Container */}
      <main className="flex-grow flex flex-col max-w-lg mx-auto w-full z-10 relative">
        {/* Progress Bar Header - Exact recreation */}
        <div className="w-full flex items-center justify-between mb-8 mt-2">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="mr-3 text-[#e2bdc7] hover:text-[#ffb0ca] p-1 rounded-full hover:bg-[#15151D] transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="mr-3 text-[#e2bdc7]/50 hover:text-white text-xs font-semibold"
            >
              Saltar
            </button>
          )}

          <div className="flex-grow flex gap-2 h-1.5">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className={`h-full rounded-full flex-1 transition-all duration-300 ${
                  index < step
                    ? 'bg-[#ff479b]'
                    : 'bg-[#353439]'
                }`}
              />
            ))}
          </div>

          <span className="text-xs font-bold text-[#e2bdc7] ml-4 whitespace-nowrap tracking-wider">
            {step}/{totalSteps}
          </span>
        </div>

        {/* Step 1: Nicho principal (Exact recreation of screenshot) */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col flex-1"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#ff479b] tracking-tight mb-2">
                  Cuéntanos sobre ti
                </h1>
                <p className="text-base text-[#e2bdc7]">
                  ¿Cuál es tu nicho principal?
                </p>
              </div>

              {/* Selection Grid */}
              <div className="grid grid-cols-2 gap-3.5 mt-2">
                {niches.map((niche) => {
                  const isSelected = selectedNiche === niche;
                  const isLast = niche === 'Otro';
                  return (
                    <button
                      key={niche}
                      onClick={() => setSelectedNiche(niche)}
                      className={`chip border rounded-full py-3.5 px-6 flex items-center justify-center font-semibold text-sm transition-all duration-200 ${
                        isLast ? 'col-span-2' : ''
                      } ${
                        isSelected
                          ? 'border-[#ff479b] bg-[#ff479b] text-white shadow-[0_4px_18px_rgba(255,71,155,0.4)] scale-[1.02]'
                          : 'border-white/10 bg-[#1f1f23] text-[#e4e1e7] hover:bg-[#353439] hover:border-white/20'
                      }`}
                    >
                      {niche}
                    </button>
                  );
                })}
              </div>

              {/* Custom input if "Otro" is selected */}
              {selectedNiche === 'Otro' && (
                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Escribe tu nicho específico (ej. Mascotas, Gaming, Finanzas)..."
                    value={customNiche}
                    onChange={(e) => setCustomNiche(e.target.value)}
                    className="w-full px-4 py-3 bg-[#15151D] border border-[#ff479b]/40 rounded-2xl text-sm text-white placeholder:text-[#e2bdc7]/40 focus:outline-none focus:border-[#ff479b]"
                  />
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Plataforma preferida */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col flex-1"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#ff479b] tracking-tight mb-2">
                  ¿Dónde publicas?
                </h1>
                <p className="text-base text-[#e2bdc7]">
                  Optimizaremos los ganchos según el algoritmo de tu canal favorito.
                </p>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                {(['TikTok', 'Instagram Reels', 'YouTube Shorts', 'Todas'] as const).map((plat) => {
                  const isSelected = selectedPlatform === plat;
                  return (
                    <button
                      key={plat}
                      onClick={() => setSelectedPlatform(plat)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between font-semibold text-sm transition-all ${
                        isSelected
                          ? 'border-[#ff479b] bg-[#ff479b]/15 text-white shadow-md'
                          : 'border-white/10 bg-[#1f1f23] text-[#e4e1e7] hover:bg-[#353439]'
                      }`}
                    >
                      <span>{plat}</span>
                      {isSelected && <Check size={18} className="text-[#ff479b]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 3: Objetivo principal */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col flex-1"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#ff479b] tracking-tight mb-2">
                  Tu meta principal
                </h1>
                <p className="text-base text-[#e2bdc7]">
                  ¿Qué buscas conseguir con tus próximos videos?
                </p>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                {[
                  'Crecer en seguidores y viralidad',
                  'Vender productos o servicios',
                  'Fidelizar comunidad y conseguir comentarios',
                  'Posicionarme como autoridad en mi tema',
                ].map((goal) => {
                  const isSelected = selectedGoal === goal;
                  return (
                    <button
                      key={goal}
                      onClick={() => setSelectedGoal(goal)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between font-semibold text-sm transition-all ${
                        isSelected
                          ? 'border-[#ff479b] bg-[#ff479b]/15 text-white shadow-md'
                          : 'border-white/10 bg-[#1f1f23] text-[#e4e1e7] hover:bg-[#353439]'
                      }`}
                    >
                      <span>{goal}</span>
                      {isSelected && <Check size={18} className="text-[#ff479b]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 4: Tono y estilo de voz */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col flex-1"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#ff479b] tracking-tight mb-2">
                  Tono de comunicación
                </h1>
                <p className="text-base text-[#e2bdc7]">
                  ¿Cómo quieres que suene tu voz en los guiones?
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-2">
                {[
                  { label: 'Cercano y estético', desc: 'Ideal para belleza y estilo' },
                  { label: 'Enérgico y motivador', desc: 'Ideal para fitness y retos' },
                  { label: 'Educativo y directo', desc: 'Paso a paso sin rodeos' },
                  { label: 'Storytelling y emoción', desc: 'Conectar desde experiencias' },
                  { label: 'Polémico y disruptivo', desc: 'Ganchos de alto debate' },
                  { label: 'Humorístico e irónico', desc: 'Situaciones cotidianas' },
                ].map((item) => {
                  const isSelected = selectedTone === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => setSelectedTone(item.label)}
                      className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between font-semibold text-xs transition-all ${
                        isSelected
                          ? 'border-[#ff479b] bg-[#ff479b]/15 text-white shadow-md'
                          : 'border-white/10 bg-[#1f1f23] text-[#e4e1e7] hover:bg-[#353439]'
                      }`}
                    >
                      <span className="text-sm font-bold text-white mb-1">{item.label}</span>
                      <span className="text-[11px] text-[#e2bdc7]/70 font-normal">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 5: Nivel de experiencia */}
          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col flex-1"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#ff479b] tracking-tight mb-2">
                  ¡Último paso!
                </h1>
                <p className="text-base text-[#e2bdc7]">
                  ¿Cuál es tu nivel actual creando contenido en video?
                </p>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                {[
                  { level: 'Principiante', desc: 'Apenas estoy empezando a hablar frente a la cámara' },
                  { level: 'Intermedio', desc: 'Publico seguido pero quiero mejorar retención y guiones' },
                  { level: 'Avanzado', desc: 'Tengo audiencia y busco escalar mi ritmo de producción' },
                ].map((item) => {
                  const isSelected = selectedExperience === item.level;
                  return (
                    <button
                      key={item.level}
                      onClick={() => setSelectedExperience(item.level)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-[#ff479b] bg-[#ff479b]/15 text-white shadow-md'
                          : 'border-white/10 bg-[#1f1f23] text-[#e4e1e7] hover:bg-[#353439]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{item.level}</div>
                        <div className="text-xs text-[#e2bdc7]/70 mt-0.5">{item.desc}</div>
                      </div>
                      {isSelected && <Check size={18} className="text-[#ff479b]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky Bottom CTA - Exact match with screenshot */}
      <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F] to-transparent z-20 flex justify-center">
        <button
          onClick={handleNext}
          className="w-full max-w-md bg-[#ff479b] hover:bg-[#b90067] text-white font-semibold text-base rounded-full py-4 px-8 shadow-[0px_10px_30px_rgba(255,71,155,0.35)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>{step === totalSteps ? 'Finalizar y Explorar' : 'Siguiente'}</span>
          {step === totalSteps && <Sparkles size={18} />}
        </button>
      </div>
    </div>
  );
};
