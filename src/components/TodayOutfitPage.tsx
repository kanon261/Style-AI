import { useState } from 'react';
import { ChevronLeft, Sun, Cloud, CloudRain, Thermometer, Wind, Briefcase, Heart, Coffee, TreePine, Sparkles, RefreshCw } from 'lucide-react';
import type { DiagnosisResult, Weather, Occasion, TodayOutfitResult } from '../types/diagnosis';
import { generateTodayOutfit } from '../lib/diagnosisEngine';

interface TodayOutfitPageProps {
  result: DiagnosisResult;
  onBack: () => void;
}

const WEATHER_OPTIONS: { value: Weather; label: string; icon: React.ReactNode; color: string }[] = [
  { value: 'sunny', label: '晴れ', icon: <Sun size={20} />, color: 'text-amber-500 bg-amber-50 border-amber-200' },
  { value: 'cloudy', label: '曇り', icon: <Cloud size={20} />, color: 'text-neutral-500 bg-neutral-50 border-neutral-200' },
  { value: 'rainy', label: '雨', icon: <CloudRain size={20} />, color: 'text-sky-500 bg-sky-50 border-sky-200' },
  { value: 'cold', label: '寒い', icon: <Thermometer size={20} />, color: 'text-blue-500 bg-blue-50 border-blue-200' },
  { value: 'hot', label: '暑い', icon: <Wind size={20} />, color: 'text-rose-500 bg-rose-50 border-rose-200' },
];

const OCCASION_OPTIONS: { value: Occasion; label: string; icon: React.ReactNode; color: string }[] = [
  { value: 'casual', label: 'カジュアル', icon: <Coffee size={20} />, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { value: 'work', label: 'お仕事', icon: <Briefcase size={20} />, color: 'text-sky-600 bg-sky-50 border-sky-200' },
  { value: 'date', label: 'デート', icon: <Heart size={20} />, color: 'text-rose-500 bg-rose-50 border-rose-200' },
  { value: 'formal', label: 'フォーマル', icon: <Sparkles size={20} />, color: 'text-neutral-700 bg-neutral-50 border-neutral-200' },
  { value: 'outdoor', label: 'アウトドア', icon: <TreePine size={20} />, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
];

const SEASON_GRADIENTS: Record<string, string> = {
  spring: 'from-orange-400 to-rose-400',
  summer: 'from-sky-400 to-rose-300',
  autumn: 'from-amber-600 to-orange-500',
  winter: 'from-neutral-700 to-neutral-900',
};

const COLOR_MAP: Record<string, string> = {
  'ホワイト': '#F5F5F5', 'アイボリー': '#FFFFF0', 'オフホワイト': '#FAF9F6',
  'ベージュ': '#F5DEB3', 'キャメル': '#C19A6B', 'ブラウン': '#8B4513',
  'ブラック': '#2D2D2D', 'グレー': '#9E9E9E', 'ライトグレー': '#D3D3D3',
  'ネイビー': '#1C2E5A', 'ソフトネイビー': '#3D5A80', 'ブルー': '#3B82F6',
  'ロイヤルブルー': '#4169E1', 'グレイッシュブルー': '#7B9EB1', 'ターコイズ': '#40E0D0',
  'グリーン': '#4CAF50', 'オリーブ': '#6B7C45', 'カーキ': '#8D8E5F',
  'レッド': '#EF4444', 'ビビッドレッド': '#DC2626', 'ディープバーガンディ': '#6B1A2A',
  'バーガンディ': '#800020', 'ピンク': '#F48FB1', 'ダスティピンク': '#D4919B',
  'スモーキーピンク': '#C9A0A8', 'アイシーピンク': '#FFD1DC', 'コーラルピンク': '#FF7F7F',
  'コーラル': '#FF6B6B', 'オレンジ': '#F97316', 'ライトオレンジ': '#FDBA74',
  'ダークオレンジ': '#C2622D', 'イエロー': '#FBBF24', 'ゴールド': '#D4A853',
  'ラベンダー': '#C5A8D4', 'モーブ': '#A67B8A', 'テラコッタ': '#C36A2D',
  'サーモン': '#FA8072', 'ピーチ': '#FFDAB9', 'マスタード': '#D4A017',
  'シルバー': '#C0C0C0', 'ミントグリーン': '#98D8C8', 'ライトブルー': '#87CEEB',
  'チャコール': '#36454F', 'ソフトローズ': '#E8B4B8',
};

function getColorHex(name: string): string {
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (name.includes(key) || key.includes(name)) return val;
  }
  return '#E5E7EB';
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 200;
}

export default function TodayOutfitPage({ result, onBack }: TodayOutfitPageProps) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [occasion, setOccasion] = useState<Occasion | null>(null);
  const [outfit, setOutfit] = useState<TodayOutfitResult | null>(null);

  const gradient = SEASON_GRADIENTS[result.season] || 'from-rose-400 to-orange-400';

  const handleGenerate = () => {
    if (!weather || !occasion) return;
    const o = generateTodayOutfit(result.season, { weather, occasion });
    setOutfit(o);
  };

  const handleReset = () => {
    setOutfit(null);
  };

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
          <p className="text-xs text-neutral-400 font-medium">Today's Outfit</p>
          <h1 className="text-base font-bold text-neutral-900">今日のコーデ提案</h1>
        </div>
      </div>

      <div className="px-4 pt-5 space-y-4">
        <div className={`bg-gradient-to-br ${gradient} rounded-3xl p-5 text-white`}>
          <p className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">Your Type</p>
          <p className="text-lg font-bold">{result.type}</p>
          <p className="text-xs text-white/80 mt-0.5">{result.seasonLabel} × {result.bodyTypeLabel}</p>
        </div>

        {!outfit && (
          <>
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-sm mb-3">今日の天気は？</h3>
              <div className="grid grid-cols-5 gap-2">
                {WEATHER_OPTIONS.map((w) => (
                  <button
                    key={w.value}
                    onClick={() => setWeather(w.value)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all duration-200 ${
                      weather === w.value
                        ? `${w.color} border-opacity-100 scale-105`
                        : 'border-neutral-100 bg-neutral-50 hover:border-neutral-200'
                    }`}
                  >
                    <span className={weather === w.value ? w.color.split(' ')[0] : 'text-neutral-400'}>{w.icon}</span>
                    <span className="text-[10px] font-semibold text-neutral-700">{w.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
              <h3 className="font-bold text-neutral-900 text-sm mb-3">今日のシーンは？</h3>
              <div className="flex flex-col gap-2">
                {OCCASION_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => setOccasion(o.value)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                      occasion === o.value
                        ? `${o.color} border-opacity-100`
                        : 'border-neutral-100 bg-white hover:border-neutral-200'
                    }`}
                  >
                    <span className={occasion === o.value ? o.color.split(' ')[0] : 'text-neutral-400'}>{o.icon}</span>
                    <span className="font-semibold text-sm text-neutral-800">{o.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!weather || !occasion}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-base py-4 rounded-2xl shadow-md shadow-rose-200 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles size={18} />
              今日のコーデを提案する
            </button>
          </>
        )}

        {outfit && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-orange-400 rounded-xl flex items-center justify-center">
                  <Sparkles size={15} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-medium">Today's Pick</p>
                  <h3 className="font-bold text-neutral-900 text-sm">今日のおすすめコーデ</h3>
                </div>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-2xl p-4 mb-4">
                <p className="text-sm font-semibold text-neutral-800 leading-relaxed">{outfit.outfit}</p>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-neutral-500 mb-3">カラーコンビ</p>
                <div className="flex gap-3">
                  {outfit.colorCombo.map((color, i) => {
                    const hex = getColorHex(color);
                    const light = isLightColor(hex);
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                        <div
                          className="w-full aspect-square rounded-2xl shadow-sm"
                          style={{
                            backgroundColor: hex,
                            border: light ? '1.5px solid #E5E7EB' : 'none',
                          }}
                        />
                        <span className="text-[10px] text-neutral-600 font-medium text-center leading-tight">{color}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4">
                <p className="text-xs font-semibold text-amber-700 mb-0.5">キーアイテム</p>
                <p className="text-sm font-bold text-amber-900">{outfit.keyItem}</p>
              </div>

              <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-3">
                <p className="text-xs font-semibold text-neutral-500 mb-0.5">スタイリングTIP</p>
                <p className="text-sm text-neutral-700">{outfit.tip}</p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 bg-white border-2 border-rose-200 text-rose-400 font-semibold text-sm py-3.5 rounded-2xl hover:bg-rose-50 transition-colors"
            >
              <RefreshCw size={16} />
              条件を変えてもう一度
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
