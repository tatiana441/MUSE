import React, { useState, useEffect } from 'react';
import { ActiveScreen, ScriptItem, InspirationCard, CreatorProfile, FeedbackSubmission } from './types';
import { INITIAL_SCRIPTS, INSPIRATION_FEED, INITIAL_PROFILE } from './data/mockData';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { SwipeInspirationView } from './components/SwipeInspirationView';
import { ScriptsListView } from './components/ScriptsListView';
import { OptimizedScriptView } from './components/OptimizedScriptView';
import { OnboardingView } from './components/OnboardingView';
import { FeedbackView } from './components/FeedbackView';
import { ScriptGeneratorModal } from './components/ScriptGeneratorModal';
import { TeleprompterModal } from './components/TeleprompterModal';
import { ToastContainer, ToastMessage } from './components/Toast';

export default function App() {
  // Load state from localStorage if available
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('scripts');
  const [scripts, setScripts] = useState<ScriptItem[]>(() => {
    const saved = localStorage.getItem('muse_scripts');
    return saved ? JSON.parse(saved) : INITIAL_SCRIPTS;
  });
  const [activeScript, setActiveScript] = useState<ScriptItem | null>(() => {
    return INITIAL_SCRIPTS[0] || null;
  });
  const [profile, setProfile] = useState<CreatorProfile>(() => {
    const saved = localStorage.getItem('muse_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });
  const [isMobileDeviceView, setIsMobileDeviceView] = useState<boolean>(false);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState<boolean>(false);
  const [isTeleprompterOpen, setIsTeleprompterOpen] = useState<boolean>(false);
  const [generatorPreFillTopic, setGeneratorPreFillTopic] = useState<string>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('muse_scripts', JSON.stringify(scripts));
  }, [scripts]);

  useEffect(() => {
    localStorage.setItem('muse_profile', JSON.stringify(profile));
  }, [profile]);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random()}`,
      text,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Actions
  const handleSelectScript = (script: ScriptItem) => {
    setActiveScript(script);
    setActiveScreen('script-detail');
  };

  const handleCreateNewScriptFromIdea = (card: InspirationCard) => {
    setGeneratorPreFillTopic(card.scriptIdea.title || card.title);
    setIsGeneratorOpen(true);
  };

  const handleScriptGenerated = (newScript: ScriptItem) => {
    setScripts((prev) => [newScript, ...prev]);
    setActiveScript(newScript);
    setActiveScreen('script-detail');
  };

  const handleDeleteScript = (id: string) => {
    setScripts((prev) => prev.filter((s) => s.id !== id));
    showToast('Guion eliminado.', 'info');
    if (activeScript?.id === id) {
      setActiveScript(null);
      setActiveScreen('scripts');
    }
  };

  const handleDuplicateScript = (script: ScriptItem) => {
    const duplicated: ScriptItem = {
      ...script,
      id: `script-${Date.now()}`,
      title: `${script.title} (Copia)`,
      status: 'borrador',
      updatedAt: 'Recién duplicado',
    };
    setScripts((prev) => [duplicated, ...prev]);
    showToast('Guion duplicado con éxito.', 'success');
  };

  const handleSubmitFeedback = async (feedback: FeedbackSubmission, refineNow: boolean) => {
    if (!activeScript) return;

    showToast('¡Gracias por tu feedback!', 'success');

    // Update script rating
    const updated = {
      ...activeScript,
      feedbackHistory: [
        ...(activeScript.feedbackHistory || []),
        {
          rating: feedback.rating,
          improvements: feedback.improvements,
          comments: feedback.comments,
          date: 'Hoy',
        },
      ],
    };

    setScripts((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    setActiveScript(updated);

    if (refineNow) {
      showToast('Reoptimizando guion con tus comentarios...', 'info');
      try {
        const response = await fetch('/api/refine-script', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            script: activeScript,
            feedbackPoints: feedback.improvements,
            customFeedback: feedback.comments,
          }),
        });
        const data = await response.json();
        if (data.success && data.script) {
          const refinedScript: ScriptItem = {
            ...activeScript,
            title: data.script.title || activeScript.title,
            hook: {
              ...activeScript.hook,
              text: data.script.hook || activeScript.hook.text,
            },
            body: {
              ...activeScript.body,
              text: data.script.body || activeScript.body.text,
            },
            cta: {
              ...activeScript.cta,
              text: data.script.cta || activeScript.cta.text,
            },
            updatedAt: 'Reoptimizado ahora',
          };
          setScripts((prev) => prev.map((s) => (s.id === refinedScript.id ? refinedScript : s)));
          setActiveScript(refinedScript);
          showToast('¡Guion reoptimizado exitosamente con tus sugerencias!', 'success');
        }
      } catch (err) {
        console.error(err);
      }
    }

    setActiveScreen('script-detail');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#e4e1e7] flex flex-col items-center">
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Outer Wrapper for responsive / phone simulator mode */}
      <div
        className={`w-full transition-all duration-300 ${
          isMobileDeviceView
            ? 'max-w-[430px] my-6 rounded-[44px] ring-[12px] ring-[#1F1F29] shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden min-h-[884px] border border-white/10 bg-[#0B0B0F]'
            : 'max-w-full'
        }`}
      >
        {/* Top Header */}
        <TopHeader
          activeScreen={activeScreen}
          onNavigate={(screen) => setActiveScreen(screen)}
          isMobileDeviceView={isMobileDeviceView}
          onToggleDeviceView={() => setIsMobileDeviceView(!isMobileDeviceView)}
          onOpenGenerator={() => {
            setGeneratorPreFillTopic('');
            setIsGeneratorOpen(true);
          }}
          notificationCount={2}
        />

        {/* Dynamic View Router */}
        <div className="flex-1 w-full">
          {/* Screen 1: Swipe de Inspiración */}
          {activeScreen === 'swipe' && (
            <SwipeInspirationView
              feed={INSPIRATION_FEED}
              onSelectIdeaToScript={handleCreateNewScriptFromIdea}
              onShowToast={showToast}
            />
          )}

          {/* Screen 2: Tus guiones */}
          {activeScreen === 'scripts' && (
            <ScriptsListView
              scripts={scripts}
              onSelectScript={handleSelectScript}
              onOpenGenerator={() => {
                setGeneratorPreFillTopic('');
                setIsGeneratorOpen(true);
              }}
              onDeleteScript={handleDeleteScript}
              onDuplicateScript={handleDuplicateScript}
            />
          )}

          {/* Screen 3: Guion optimizado */}
          {activeScreen === 'script-detail' && activeScript && (
            <OptimizedScriptView
              script={activeScript}
              onBack={() => setActiveScreen('scripts')}
              onOpenFeedback={() => setActiveScreen('feedback')}
              onOpenTeleprompter={() => setIsTeleprompterOpen(true)}
              onShowToast={showToast}
            />
          )}

          {/* Screen 4: Onboarding (Cuéntanos sobre ti - 1/5) */}
          {activeScreen === 'onboarding' && (
            <OnboardingView
              profile={profile}
              onSaveProfile={(updated) => setProfile(updated)}
              onComplete={() => setActiveScreen('scripts')}
              onShowToast={showToast}
            />
          )}

          {/* Screen 5: Feedback del guion (2/2) */}
          {activeScreen === 'feedback' && (
            <FeedbackView
              script={activeScript}
              onClose={() => setActiveScreen(activeScript ? 'script-detail' : 'scripts')}
              onSubmitFeedback={handleSubmitFeedback}
            />
          )}
        </div>

        {/* Mobile Sticky Bottom Navigation */}
        <BottomNav
          activeScreen={activeScreen}
          onNavigate={(screen) => setActiveScreen(screen)}
          onOpenGenerator={() => {
            setGeneratorPreFillTopic('');
            setIsGeneratorOpen(true);
          }}
        />
      </div>

      {/* Generator Modal */}
      <ScriptGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        onScriptGenerated={handleScriptGenerated}
        defaultTopic={generatorPreFillTopic}
        defaultNiche={profile.niche || 'Belleza'}
        onShowToast={showToast}
      />

      {/* Teleprompter Modal */}
      {activeScript && (
        <TeleprompterModal
          script={activeScript}
          isOpen={isTeleprompterOpen}
          onClose={() => setIsTeleprompterOpen(false)}
        />
      )}
    </div>
  );
}
