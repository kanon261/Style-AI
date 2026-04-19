import { useState, useEffect, useRef } from 'react';
import TopPage from './components/TopPage';
import DiagnoseForm from './components/DiagnoseForm';
import LoadingScreen from './components/LoadingScreen';
import ResultCard from './components/ResultCard';
import TodayOutfitPage from './components/TodayOutfitPage';
import WardrobePage from './components/WardrobePage';
import DiagnosisHistoryPage from './components/DiagnosisHistoryPage';
import CoupleDiagnosisPage from './components/CoupleDiagnosisPage';
import PresentationPage from './components/PresentationPage';
import type { AppScreen, DiagnosisInput, DiagnosisResult } from './types/diagnosis';
import { generateDiagnosis } from './lib/api';
import { loadSharedDiagnosis, saveDiagnosisHistory } from './lib/share';

function getSessionId(): string {
  let id = localStorage.getItem('styleai_session');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('styleai_session', id);
  }
  return id;
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('top');
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sessionId = useRef(getSessionId()).current;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shareId = params.get('share');
    if (shareId) {
      setScreen('loading');
      loadSharedDiagnosis(shareId).then((shared) => {
        if (shared) {
          setResult(shared);
          setScreen('result');
        } else {
          setScreen('top');
        }
      });
    }
    if (params.get('slides') === '1') {
      setScreen('presentation');
    }
  }, []);

  const handleDiagnoseSubmit = async (input: DiagnosisInput) => {
    setScreen('loading');
    setError(null);
    try {
      const data = await generateDiagnosis(input);
      setResult(data);
      saveDiagnosisHistory(sessionId, data);
      setScreen('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : '診断に失敗しました');
      setScreen('diagnose');
    }
  };

  const goHome = () => {
    window.history.replaceState({}, '', window.location.pathname);
    setScreen('top');
  };

  if (screen === 'presentation') {
    return <PresentationPage />;
  }

  return (
    <div className="max-w-md mx-auto min-h-screen relative">
      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl shadow-lg max-w-sm w-full mx-4">
          {error}
        </div>
      )}

      {screen === 'top' && (
        <TopPage onStart={() => setScreen('diagnose')} />
      )}
      {screen === 'diagnose' && (
        <DiagnoseForm
          onSubmit={handleDiagnoseSubmit}
          onBack={() => setScreen('top')}
        />
      )}
      {screen === 'loading' && <LoadingScreen />}
      {screen === 'result' && result && (
        <ResultCard
          result={result}
          onRetry={() => setScreen('diagnose')}
          onHome={goHome}
          onTodayOutfit={() => setScreen('today')}
          onWardrobe={() => setScreen('wardrobe')}
          onHistory={() => setScreen('history')}
          onCouple={() => setScreen('couple')}
        />
      )}
      {screen === 'today' && result && (
        <TodayOutfitPage
          result={result}
          onBack={() => setScreen('result')}
        />
      )}
      {screen === 'wardrobe' && result && (
        <WardrobePage
          result={result}
          sessionId={sessionId}
          onBack={() => setScreen('result')}
        />
      )}
      {screen === 'history' && (
        <DiagnosisHistoryPage
          sessionId={sessionId}
          onViewResult={(r) => { setResult(r); setScreen('result'); }}
          onBack={() => setScreen('result')}
        />
      )}
      {screen === 'couple' && result && (
        <CoupleDiagnosisPage
          myResult={result}
          sessionId={sessionId}
          onBack={() => setScreen('result')}
        />
      )}
    </div>
  );
}
