import { useState } from 'react';
import { ChevronLeft, Heart, Sparkles, Users, RefreshCw } from 'lucide-react';
import type { DiagnosisResult, CoupleResult, PersonalColorSeason } from '../types/diagnosis';
import { generateCoupleCompatibility } from '../lib/diagnosisEngine';
import DiagnoseForm from './DiagnoseForm';
import { generateDiagnosis } from '../lib/api';

interface CoupleDiagnosisPageProps {
  myResult: DiagnosisResult;
  sessionId: string;
  onBack: () => void;
}

const SEASON_GRADIENTS: Record<string, string> = {
  spring: 'from-orange-400 to-rose-400',
  summer: 'from-sky-400 to-rose-300',
  autumn: 'from-amber-600 to-orange-500',
  winter: 'from-neutral-700 to-neutral-900',
};

const COLOR_MAP: Record<string, string> = {
  'ホワイト': '#F5F5F5', 'ベージュ': '#F5DEB3', 'キャメル': '#C19A6B',
  'ブラウン': '#8B4513', 'ブラック': '#2D2D2D', 'グレー': '#9E9E9E',
  'ネイビー': '#1C2E5A', 'ブルー': '#3B82F6', 'ターコイズ': '#40E0D0',
  'グリーン': '#4CAF50', 'オリーブ': '#6B7C45', 'カーキ': '#8D8E5F',
  'レッド': '#EF4444', 'ビビッドレッド': '#DC2626', 'バーガンディ': '#800020',
  'ピンク': '#F48FB1', 'ダスティピンク': '#D4919B', 'アイシーピンク': '#FFD1DC',
  'コーラルピンク': '#FF7F7F', 'コーラル': '#FF6B6B', 'オレンジ': '#F97316',
  'ライトオレンジ': '#FDBA74', 'イエロー': '#FBBF24', 'ゴールド': '#D4A853',
  'ラベンダー': '#C5A8D4', 'モーブ': '#A67B8A', 'テラコッタ': '#C36A2D',
  'マスタード': '#D4A017', 'シルバー': '#C0C0C0', 'ミントグリーン': '#98D8C8',
};

function getColorHex(name: string): string {
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (name.includes(key) || key.includes(name)) return val;
  }
  return '#E5E7EB';
}

type Step = 'intro' | 'form' | 'loading' | 'result';

export default function CoupleDiagnosisPage({ myResult, onBack }: CoupleDiagnosisPageProps) {
  const [step, setStep] = useState<Step>('intro');
  const [partnerResult, setPartnerResult] = useState<DiagnosisResult | null>(null);
  const [coupleResult, setCoupleResult] = useState<CoupleResult | null>(null);

  const handlePartnerSubmit = async (input: Parameters<typeof generateDiagnosis>[0]) => {
    setStep('loading');
    const pr = await generateDiagnosis(input);
    const compat = generateCoupleCompatibility(myResult.season as PersonalColorSeason, pr.season as PersonalColorSeason);
    setPartnerResult(pr);
    setCoupleResult({
      person1: myResult,
      person2: pr,
      compatibility: compat.compatibility,
      sharedColors: compat.sharedColors,
      coordinateAdvice: compat.coordinateAdvice,
    });
    setStep('result');
  };

  if (step === 'form') {
    return (
      <DiagnoseForm
        onSubmit={handlePartnerSubmit}
        onBack={() => setStep('intro')}
      />
    );
  }

  if (step === 'loading') {
    return (
      <div className="min-h-screen bg-[#FFF8F5] flex flex-col items-center justify-center px-6">
        <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-orange-400 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-rose-200">
          <Heart size={28} className="text-white" />
        </div>
        <p className="text-lg font-bold text-neutral-900 mb-2">2人の相性を分析中...</p>
        <div className="flex gap-1.5 mt-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F5] pb-8">
      <div className="sticky top-0 z-10 bg-[#FFF8F5]/95 backdrop-blur-sm border-b border-rose-100 px-6 py-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-neutral-200 hover:border-rose-200 transition-colors"
        >
          <ChevronLeft size={18} className="text-neutral-500" />
        </button>
        <div>
          <p className="text-xs text-neutral-400 font-medium">Couple Diagnosis</p>
          <h1 className="text-base font-bold text-neutral-900">2人診断</h1>
        </div>
      </div>

      <div className="px-4 pt-5 space-y-4">
        {step === 'intro' && (
          <>
            <div className="bg-gradient-to-br from-rose-400 to-orange-400 rounded-3xl p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Heart size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-widest">Couple Mode</p>
                  <h2 className="text-lg font-bold">2人のカラーを比べよう</h2>
                </div>
              </div>
              <p className="text-sm text-white/90 leading-relaxed">
                パートナーや友達の診断を行うと、2人の相性・共通カラー・ペアコーデ提案が見られます。
              </p>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <div className="flex items-center gap-2 mb-3">
                <Users size={16} className="text-rose-400" />
                <h3 className="font-bold text-neutral-900 text-sm">あなたの結果</h3>
              </div>
              <div className={`flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br ${SEASON_GRADIENTS[myResult.season]} bg-opacity-10`}>
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${SEASON_GRADIENTS[myResult.season]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-sm font-bold">あ</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-800">{myResult.type}</p>
                  <p className="text-xs text-neutral-400">{myResult.seasonLabel} · {myResult.bodyTypeLabel}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep('form')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-base py-4 rounded-2xl shadow-md shadow-rose-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <Heart size={18} />
              相手を診断する
            </button>
          </>
        )}

        {step === 'result' && coupleResult && partnerResult && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="bg-gradient-to-br from-rose-400 to-orange-400 rounded-3xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={18} className="text-white/80" fill="currentColor" />
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-widest">Compatibility</p>
                </div>
                <p className="text-base font-bold leading-relaxed">{coupleResult.compatibility}</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-sm mb-3">2人のタイプ比較</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-2xl p-3 bg-gradient-to-br ${SEASON_GRADIENTS[myResult.season]} text-white`}>
                  <p className="text-[10px] font-semibold text-white/70 mb-1">あなた</p>
                  <p className="text-sm font-bold leading-tight">{myResult.type}</p>
                  <p className="text-[10px] text-white/80 mt-0.5">{myResult.seasonLabel}</p>
                </div>
                <div className={`rounded-2xl p-3 bg-gradient-to-br ${SEASON_GRADIENTS[partnerResult.season]} text-white`}>
                  <p className="text-[10px] font-semibold text-white/70 mb-1">相手</p>
                  <p className="text-sm font-bold leading-tight">{partnerResult.type}</p>
                  <p className="text-[10px] text-white/80 mt-0.5">{partnerResult.seasonLabel}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={15} className="text-rose-400" />
                <h3 className="font-bold text-neutral-900 text-sm">2人の共通カラー</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {coupleResult.sharedColors.map((color, i) => (
                  <div key={i} className="flex items-center gap-1.5 bg-neutral-50 border border-neutral-100 rounded-xl px-3 py-1.5">
                    <div
                      className="w-3.5 h-3.5 rounded-full border border-neutral-200 flex-shrink-0"
                      style={{ backgroundColor: getColorHex(color) }}
                    />
                    <span className="text-xs text-neutral-700 font-medium">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <div className="flex items-center gap-2 mb-3">
                <Heart size={15} className="text-rose-400" />
                <h3 className="font-bold text-neutral-900 text-sm">ペアコーデアドバイス</h3>
              </div>
              <div className="flex flex-col gap-2">
                {coupleResult.coordinateAdvice.map((advice, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-rose-500 text-[10px] font-bold">{i + 1}</span>
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed">{advice}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => { setStep('intro'); setPartnerResult(null); setCoupleResult(null); }}
              className="w-full flex items-center justify-center gap-2 bg-white border-2 border-rose-200 text-rose-400 font-semibold text-sm py-3.5 rounded-2xl hover:bg-rose-50 transition-colors"
            >
              <RefreshCw size={16} />
              別の人を診断する
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
