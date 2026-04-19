import { useState } from 'react';
import { Sparkles, AlertCircle, RefreshCw, Home, Check, Share2, Copy, Star, Sun, ShoppingBag, Clock, Heart, Tag } from 'lucide-react';
import type { DiagnosisResult } from '../types/diagnosis';
import { getCelebrities, getRecommendedItems } from '../lib/diagnosisEngine';

interface ResultCardProps {
  result: DiagnosisResult;
  onRetry: () => void;
  onHome: () => void;
  onTodayOutfit?: () => void;
  onWardrobe?: () => void;
  onHistory?: () => void;
  onCouple?: () => void;
}

const COLOR_MAP: Record<string, string> = {
  'ホワイト': '#F5F5F5',
  'アイボリー': '#FFFFF0',
  'オフホワイト': '#FAF9F6',
  'ミルキーホワイト': '#FFF8F0',
  'ベージュ': '#F5DEB3',
  'キャメル': '#C19A6B',
  'ブラウン': '#8B4513',
  'ブラック': '#2D2D2D',
  'グレー': '#9E9E9E',
  'ライトグレー': '#D3D3D3',
  'ネイビー': '#1C2E5A',
  'ソフトネイビー': '#3D5A80',
  'ブルー': '#3B82F6',
  'ロイヤルブルー': '#4169E1',
  'グレイッシュブルー': '#7B9EB1',
  'スカイブルー': '#87CEEB',
  'ターコイズ': '#40E0D0',
  'グリーン': '#4CAF50',
  'オリーブ': '#6B7C45',
  'カーキ': '#8D8E5F',
  'レッド': '#EF4444',
  'ビビッドレッド': '#DC2626',
  'ディープバーガンディ': '#6B1A2A',
  'バーガンディ': '#800020',
  'ピンク': '#F48FB1',
  'ダスティピンク': '#D4919B',
  'スモーキーピンク': '#C9A0A8',
  'ライトピンク': '#FFB6C1',
  'アイシーピンク': '#FFD1DC',
  'コーラルピンク': '#FF7F7F',
  'コーラル': '#FF6B6B',
  'オレンジ': '#F97316',
  'ライトオレンジ': '#FDBA74',
  'ダークオレンジ': '#C2622D',
  'イエロー': '#FBBF24',
  'ゴールド': '#D4A853',
  'シャンパン': '#F7E7CE',
  'ラベンダー': '#C5A8D4',
  'モーブ': '#A67B8A',
  'テラコッタ': '#C36A2D',
  'サーモンピンク': '#FA8072',
  'ピーチ': '#FFDAB9',
  'マスタード': '#D4A017',
  'シルバー': '#C0C0C0',
  'コッパー': '#B87333',
  'ミントグリーン': '#98D8C8',
};

function getColorHex(colorName: string): string {
  for (const [key, value] of Object.entries(COLOR_MAP)) {
    if (colorName.includes(key) || key.includes(colorName)) return value;
  }
  return '#E5E7EB';
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 200;
}

const SEASON_GRADIENTS: Record<string, string> = {
  spring: 'from-orange-400 to-rose-400',
  summer: 'from-sky-400 to-rose-300',
  autumn: 'from-amber-600 to-orange-500',
  winter: 'from-neutral-700 to-neutral-900',
};

export default function ResultCard({ result, onRetry, onHome, onTodayOutfit, onWardrobe, onHistory, onCouple }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const gradient = SEASON_GRADIENTS[result.season] || 'from-rose-400 to-orange-400';
  const celebrities = getCelebrities(result.season);
  const recommendedItems = getRecommendedItems(result.season, result.bodyType);

  const handleShare = async () => {
    const url = result.shareId
      ? `${window.location.origin}?share=${result.shareId}`
      : window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${result.type}の診断結果`,
          text: `私は「${result.type}」でした！${result.seasonLabel}×${result.bodyTypeLabel}の診断結果をチェックしてみて！`,
          url,
        });
      } catch {
        copyToClipboard(url);
      }
    } else {
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F5] pb-8">
      <div className="sticky top-0 z-10 bg-[#FFF8F5]/95 backdrop-blur-sm border-b border-rose-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-rose-400 to-orange-400 rounded-lg flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-lg font-bold text-neutral-900">診断結果</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-500 text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-rose-100 transition-colors"
          >
            {copied ? <Copy size={13} /> : <Share2 size={13} />}
            {copied ? 'コピー済み' : 'シェア'}
          </button>
          <button
            onClick={onHome}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-neutral-200 hover:border-rose-200 transition-colors"
          >
            <Home size={15} className="text-neutral-500" />
          </button>
        </div>
      </div>

      <div className="px-4 pt-5 space-y-4">
        <div className={`bg-gradient-to-br ${gradient} rounded-3xl p-6 text-white shadow-lg relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/4" />
          <div className="relative z-10">
            <p className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">Your Type</p>
            <h2 className="text-2xl font-bold mb-2 leading-tight">{result.type}</h2>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs bg-white/20 text-white font-medium px-2.5 py-1 rounded-full">{result.seasonLabel}</span>
              <span className="text-xs bg-white/20 text-white font-medium px-2.5 py-1 rounded-full">{result.bodyTypeLabel}</span>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">{result.comment}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <SectionTitle icon="✦" label="あなたの特徴" />
          <div className="flex flex-col gap-2 mt-3">
            {result.characteristics.map((char, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-5 h-5 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={11} className="text-rose-500" />
                </div>
                <p className="text-sm text-neutral-700">{char}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <SectionTitle icon="💄" label="おすすめメイク" />
          <p className="text-xs text-neutral-400 mt-1 mb-3">あなたのパーソナルカラーに合わせたメイクアップ提案</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: 'ファンデーション',
                short: 'ファンデ',
                value: result.makeupSuggestions.foundation,
                keyword: `${result.seasonLabel} ${result.makeupSuggestions.foundation} ファンデーション`,
                illustration: <FoundationIllustration color={SEASON_MAKEUP_COLORS[result.season].foundation} />,
              },
              {
                label: 'アイシャドウ',
                short: 'アイシャドウ',
                value: result.makeupSuggestions.eyeshadow,
                keyword: `${result.seasonLabel} ${result.makeupSuggestions.eyeshadow} アイシャドウ`,
                illustration: <EyeshadowIllustration colors={SEASON_MAKEUP_COLORS[result.season].eyeshadow} />,
              },
              {
                label: 'リップ',
                short: 'リップ',
                value: result.makeupSuggestions.lipstick,
                keyword: `${result.seasonLabel} ${result.makeupSuggestions.lipstick} リップ`,
                illustration: <LipstickIllustration color={SEASON_MAKEUP_COLORS[result.season].lip} />,
              },
              {
                label: 'チーク',
                short: 'チーク',
                value: result.makeupSuggestions.blush,
                keyword: `${result.seasonLabel} ${result.makeupSuggestions.blush} チーク`,
                illustration: <BlushIllustration color={SEASON_MAKEUP_COLORS[result.season].blush} />,
              },
            ].map((item) => (
              <div key={item.label} className="bg-gradient-to-b from-rose-50 to-white rounded-2xl p-3 flex flex-col gap-2 border border-rose-100">
                <div className="flex flex-col items-center pt-1 pb-0.5">
                  {item.illustration}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wide mb-0.5">{item.short}</p>
                  <p className="text-xs text-neutral-700 leading-snug">{item.value}</p>
                </div>
                <div className="flex gap-1 mt-auto">
                  <a
                    href={`https://www.pinterest.jp/search/pins/?q=${encodeURIComponent(item.keyword)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 text-[9px] font-semibold bg-red-100 text-red-500 hover:bg-red-200 transition-colors py-1.5 rounded-lg"
                  >
                    <PinterestIcon />
                    参考を見る
                  </a>
                  <a
                    href={`https://cosme.net/search/searchWord=${encodeURIComponent(item.keyword)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 text-[9px] font-semibold bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors py-1.5 rounded-lg"
                  >
                    <CosmeIcon />
                    商品を見る
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <SectionTitle icon="🎨" label="似合うカラーパレット" />
          <div className="mt-4 grid grid-cols-5 gap-2 mb-3">
            {result.fashionColors.slice(0, 5).map((color, i) => {
              const hex = getColorHex(color);
              const isLight = isLightColor(hex);
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-full aspect-square rounded-2xl shadow-sm border border-neutral-100"
                    style={{ backgroundColor: hex }}
                  >
                    {isLight && <div className="w-full h-full rounded-2xl border border-neutral-200/60" />}
                  </div>
                  <span className="text-[10px] text-neutral-600 font-medium text-center leading-tight">{color}</span>
                </div>
              );
            })}
          </div>
          {result.fashionColors.length > 5 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {result.fashionColors.slice(5).map((color, i) => {
                const hex = getColorHex(color);
                return (
                  <div key={i} className="flex items-center gap-1.5 bg-neutral-50 rounded-full px-2.5 py-1 border border-neutral-100">
                    <div className="w-3 h-3 rounded-full border border-neutral-200 flex-shrink-0" style={{ backgroundColor: hex }} />
                    <span className="text-[10px] text-neutral-600 font-medium">{color}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <SectionTitle icon="👗" label="ファッション提案" />
          <div className="mt-3 flex flex-col gap-2">
            {result.fashionStyles.map((style, i) => (
              <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100/60">
                <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={11} className="text-orange-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-neutral-700 leading-snug">{style}</p>
                  <div className="flex gap-1.5 mt-1.5">
                    <a
                      href={`https://www.pinterest.jp/search/pins/?q=${encodeURIComponent(`${result.seasonLabel} ${result.bodyTypeLabel} ${style} コーデ`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-semibold bg-red-100 text-red-500 hover:bg-red-200 transition-colors px-2 py-1 rounded-lg"
                    >
                      <PinterestIcon />
                      コーデ例
                    </a>
                    <a
                      href={`https://zozo.jp/search/?keyword=${encodeURIComponent(`${result.seasonLabel} ${style}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-semibold bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors px-2 py-1 rounded-lg"
                    >
                      <ZozoIcon />
                      買う
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <div className="flex items-center gap-2 mb-4">
            <SectionTitle icon="🦴" label={`骨格診断：${result.bodyTypeLabel}`} />
            <span className="ml-auto text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">{result.bodyTypeLabel}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
              <p className="text-xs font-semibold text-emerald-600 mb-2">おすすめシルエット</p>
              <div className="flex flex-col gap-1.5">
                {result.bodyTypeSuggestions.silhouettes.map((s, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <Check size={10} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-neutral-700 leading-snug">{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-sky-50 rounded-xl p-3 border border-sky-100">
              <p className="text-xs font-semibold text-sky-600 mb-2">おすすめ素材・柄</p>
              <div className="flex flex-col gap-1.5">
                {result.bodyTypeSuggestions.fabrics.map((f, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <Check size={10} className="text-sky-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-neutral-700 leading-snug">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
            <p className="text-xs font-semibold text-neutral-500 mb-2">骨格的に避けるべきアイテム</p>
            <div className="flex flex-col gap-1">
              {[...result.bodyTypeSuggestions.ngSilhouettes, ...result.bodyTypeSuggestions.ngFabrics].map((item, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-red-400 text-xs font-bold flex-shrink-0 mt-0.5">✕</span>
                  <p className="text-xs text-neutral-600 leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <div className="flex items-center gap-2 mb-1">
            <SectionTitle icon="🛍️" label="あなたに似合うアイテム例" />
          </div>
          <p className="text-xs text-neutral-400 mb-4">{result.seasonLabel} × {result.bodyTypeLabel} に合わせて厳選</p>
          <div className="flex flex-col gap-3">
            {recommendedItems.map((item, i) => (
              <RecommendedItemCard key={i} item={item} colorMap={COLOR_MAP} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <SectionTitle icon="⭐" label="同じタイプの有名人" />
          <p className="text-xs text-neutral-400 mt-1 mb-3">あなたと同じパーソナルカラータイプの方々です</p>
          <div className="flex flex-wrap gap-2">
            {celebrities.map((celeb, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100 rounded-full px-3 py-1.5">
                <Star size={11} className="text-rose-400 flex-shrink-0" fill="currentColor" />
                <span className="text-xs font-semibold text-neutral-700">{celeb}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 bg-amber-50 border border-amber-100 rounded-xl p-3">
            <p className="text-xs text-amber-700 leading-relaxed">
              これらの方々が着こなしているコーデや使っているカラーを参考にするとパーソナルカラーを活かしやすいですよ。
            </p>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-3xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle size={16} className="text-amber-400" />
              <p className="text-sm font-semibold text-white">パーソナルカラーNG例</p>
            </div>
            <div className="flex flex-col gap-2">
              {result.ngItems.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-red-400 text-sm font-bold flex-shrink-0">✕</span>
                  <p className="text-sm text-neutral-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
          <h3 className="font-bold text-neutral-900 text-sm mb-3">もっと活用する</h3>
          <div className="grid grid-cols-2 gap-3">
            {onTodayOutfit && (
              <button
                onClick={onTodayOutfit}
                className="flex flex-col items-start gap-2 p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 hover:border-amber-200 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-amber-400 rounded-xl flex items-center justify-center">
                  <Sun size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-800">今日のコーデ</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">天気×シーン別提案</p>
                </div>
              </button>
            )}
            {onWardrobe && (
              <button
                onClick={onWardrobe}
                className="flex flex-col items-start gap-2 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 hover:border-emerald-200 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <ShoppingBag size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-800">ワードローブ</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">アイテム相性チェック</p>
                </div>
              </button>
            )}
            {onHistory && (
              <button
                onClick={onHistory}
                className="flex flex-col items-start gap-2 p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 hover:border-sky-200 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-sky-500 rounded-xl flex items-center justify-center">
                  <Clock size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-800">診断履歴</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">季節変化をトラッキング</p>
                </div>
              </button>
            )}
            {onCouple && (
              <button
                onClick={onCouple}
                className="flex flex-col items-start gap-2 p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 hover:border-rose-200 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-rose-400 rounded-xl flex items-center justify-center">
                  <Heart size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-800">2人診断</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">ペアコーデ相性</p>
                </div>
              </button>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100 rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Share2 size={16} className="text-rose-400" />
            <p className="text-sm font-bold text-neutral-900">結果をシェアしよう</p>
          </div>
          <p className="text-xs text-neutral-500 mb-4 leading-relaxed">
            診断結果をSNSや友達に送ってみよう！URLをコピーして共有できます。
          </p>
          <button
            onClick={handleShare}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-sm py-3.5 rounded-2xl shadow-md shadow-rose-200 hover:shadow-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            {copied ? <Copy size={16} /> : <Share2 size={16} />}
            {copied ? 'URLをコピーしました！' : '診断結果をシェアする'}
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onRetry}
            className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-rose-200 text-rose-400 font-semibold text-sm py-3.5 rounded-2xl hover:bg-rose-50 transition-colors"
          >
            <RefreshCw size={16} />
            もう一度診断
          </button>
          <button
            onClick={onHome}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-sm py-3.5 rounded-2xl shadow-md shadow-rose-200 hover:shadow-lg transition-all"
          >
            <Home size={16} />
            トップへ
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-base">{icon}</span>
      <h3 className="font-bold text-neutral-900 text-sm">{label}</h3>
    </div>
  );
}

function PinterestIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  );
}

function ZozoIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
    </svg>
  );
}

function CosmeIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
  );
}

const SEASON_MAKEUP_COLORS: Record<string, { foundation: string; eyeshadow: string[]; lip: string; blush: string }> = {
  spring: {
    foundation: '#F5C5A3',
    eyeshadow: ['#F9A880', '#F4C2A1', '#FDDBB4'],
    lip: '#E8735A',
    blush: '#F5A28A',
  },
  summer: {
    foundation: '#F0C4C4',
    eyeshadow: ['#C9A0C0', '#E8B4D0', '#D4B8D8'],
    lip: '#C47090',
    blush: '#E8A0B0',
  },
  autumn: {
    foundation: '#D4A070',
    eyeshadow: ['#C47A50', '#A0522D', '#8B6040'],
    lip: '#A0352A',
    blush: '#C06840',
  },
  winter: {
    foundation: '#E8D0D0',
    eyeshadow: ['#404040', '#808080', '#C0A0B0'],
    lip: '#8B0020',
    blush: '#D08090',
  },
};

function FoundationIllustration({ color }: { color: string }) {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <ellipse cx="26" cy="44" rx="10" ry="4" fill="#E5E7EB" opacity="0.5" />
      <rect x="20" y="10" width="12" height="28" rx="6" fill={color} />
      <rect x="21" y="9" width="10" height="6" rx="2" fill="#F9FAFB" />
      <rect x="22" y="10" width="8" height="4" rx="1.5" fill="#E5E7EB" />
      <rect x="22.5" y="14" width="7" height="1.5" rx="0.75" fill="white" opacity="0.6" />
      <rect x="20" y="32" width="12" height="6" rx="3" fill={color} style={{ filter: 'brightness(0.85)' }} />
      <ellipse cx="26" cy="38" rx="6" ry="1.5" fill={color} style={{ filter: 'brightness(0.75)' }} />
    </svg>
  );
}

function EyeshadowIllustration({ colors }: { colors: string[] }) {
  const [c1, c2, c3] = colors;
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <ellipse cx="26" cy="44" rx="12" ry="3" fill="#E5E7EB" opacity="0.4" />
      <rect x="10" y="18" width="32" height="22" rx="5" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="1" />
      <rect x="11" y="19" width="10" height="20" rx="3" fill={c1} />
      <rect x="21" y="19" width="10" height="20" rx="0" fill={c2} />
      <rect x="31" y="19" width="10" height="20" rx="3" style={{ borderRadius: '0 3px 3px 0' }} fill={c3} />
      <rect x="11" y="19" width="30" height="20" rx="3" fill="white" opacity="0.12" />
      <rect x="13" y="22" width="6" height="3" rx="1.5" fill="white" opacity="0.35" />
      <rect x="10" y="10" width="32" height="9" rx="4" fill="#E5E7EB" />
      <rect x="22" y="11.5" width="8" height="6" rx="2" fill="white" opacity="0.6" />
    </svg>
  );
}

function LipstickIllustration({ color }: { color: string }) {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <ellipse cx="26" cy="46" rx="8" ry="3" fill="#E5E7EB" opacity="0.5" />
      <rect x="21" y="28" width="10" height="16" rx="2" fill="#D1D5DB" />
      <rect x="22" y="29" width="8" height="14" rx="1.5" fill="#9CA3AF" />
      <rect x="22" y="29" width="8" height="2" rx="1" fill="#6B7280" />
      <rect x="22" y="20" width="8" height="10" rx="1" fill={color} style={{ filter: 'brightness(0.9)' }} />
      <path d="M22 20 Q26 8 30 20 Z" fill={color} />
      <path d="M23 19 Q26 10 29 19" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
      <rect x="23" y="15" width="3" height="5" rx="1.5" fill="white" opacity="0.25" />
    </svg>
  );
}

function BlushIllustration({ color }: { color: string }) {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <ellipse cx="26" cy="45" rx="14" ry="4" fill="#E5E7EB" opacity="0.4" />
      <circle cx="26" cy="28" r="16" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="1" />
      <circle cx="26" cy="28" r="13" fill="white" />
      <circle cx="26" cy="28" r="11" fill={color} opacity="0.25" />
      <circle cx="26" cy="28" r="7" fill={color} opacity="0.5" />
      <circle cx="26" cy="28" r="4" fill={color} opacity="0.75" />
      <circle cx="26" cy="28" r="2" fill={color} />
      <ellipse cx="22" cy="24" rx="3" ry="2" fill="white" opacity="0.3" transform="rotate(-30 22 24)" />
      <rect x="22" y="12" width="8" height="4" rx="2" fill="#E5E7EB" />
      <rect x="24" y="8" width="4" height="5" rx="1.5" fill="#D1D5DB" />
    </svg>
  );
}

interface BrandItemData {
  brand: string;
  itemName: string;
  searchKeyword: string;
}

interface RecommendedItemData {
  category: string;
  name: string;
  description: string;
  colors: string[];
  pinterestKeyword: string;
  zozoKeyword: string;
  brandExamples: BrandItemData[];
}

function ClothingIllustration({ category, primaryColor, secondaryColor }: { category: string; primaryColor: string; secondaryColor: string }) {
  const c = primaryColor;
  const s = secondaryColor;
  if (category === 'トップス') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="51" rx="12" ry="3" fill="#E5E7EB" opacity="0.5" />
        <path d="M18 16 L10 22 L15 25 L16 48 L40 48 L41 25 L46 22 L38 16 Q34 20 28 20 Q22 20 18 16Z" fill={c} />
        <path d="M18 16 L10 22 L15 25 L16 28" stroke={s} strokeWidth="0.5" fill="none" opacity="0.4" />
        <path d="M38 16 L46 22 L41 25 L40 28" stroke={s} strokeWidth="0.5" fill="none" opacity="0.4" />
        <path d="M22 20 Q28 24 34 20" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
        <ellipse cx="28" cy="18" rx="5" ry="3.5" fill={c} style={{ filter: 'brightness(1.1)' }} />
        <path d="M25 17 Q28 14.5 31 17" fill={s} opacity="0.25" />
        <rect x="22" y="22" width="12" height="1.5" rx="0.75" fill="white" opacity="0.2" />
      </svg>
    );
  }
  if (category === 'ボトムス' || category === 'スカート') {
    const isSkirt = category === 'スカート';
    if (isSkirt) {
      return (
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <ellipse cx="28" cy="51" rx="14" ry="3" fill="#E5E7EB" opacity="0.5" />
          <rect x="20" y="10" width="16" height="6" rx="3" fill={s} opacity="0.8" />
          <path d="M16 16 Q14 32 10 48 L46 48 Q42 32 40 16 Z" fill={c} />
          <path d="M28 16 L28 46" stroke="white" strokeWidth="0.8" opacity="0.15" />
          <path d="M16 16 Q14 32 12 44" stroke="white" strokeWidth="0.8" opacity="0.2" fill="none" />
          <rect x="20" y="11" width="16" height="3" rx="1.5" fill="white" opacity="0.2" />
        </svg>
      );
    }
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="51" rx="14" ry="3" fill="#E5E7EB" opacity="0.5" />
        <rect x="19" y="10" width="18" height="5" rx="2.5" fill={s} opacity="0.8" />
        <rect x="19" y="14" width="8.5" height="34" rx="3" fill={c} />
        <rect x="28.5" y="14" width="8.5" height="34" rx="3" fill={c} style={{ filter: 'brightness(0.92)' }} />
        <rect x="27" y="14" width="2" height="34" fill={c} style={{ filter: 'brightness(0.85)' }} />
        <rect x="20" y="11" width="16" height="2.5" rx="1.25" fill="white" opacity="0.2" />
      </svg>
    );
  }
  if (category === 'アウター') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="51" rx="13" ry="3" fill="#E5E7EB" opacity="0.5" />
        <path d="M17 14 L8 21 L13 24 L14 48 L42 48 L43 24 L48 21 L39 14 Q35 18 28 18 Q21 18 17 14Z" fill={c} />
        <path d="M17 14 L8 21 L13 24 L14 27" stroke={s} strokeWidth="0.8" fill="none" opacity="0.4" />
        <path d="M39 14 L48 21 L43 24 L42 27" stroke={s} strokeWidth="0.8" fill="none" opacity="0.4" />
        <rect x="26.5" y="18" width="3" height="28" rx="1.5" fill={s} opacity="0.35" />
        <circle cx="28" cy="26" r="1.5" fill={s} opacity="0.5" />
        <circle cx="28" cy="32" r="1.5" fill={s} opacity="0.5" />
        <circle cx="28" cy="38" r="1.5" fill={s} opacity="0.5" />
        <rect x="17" y="20" width="8" height="1.5" rx="0.75" fill="white" opacity="0.2" />
      </svg>
    );
  }
  if (category === 'ワンピース') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="51" rx="13" ry="3" fill="#E5E7EB" opacity="0.5" />
        <path d="M20 10 Q28 8 36 10 L38 22 L42 48 L14 48 L18 22 Z" fill={c} />
        <path d="M18 22 Q28 26 38 22" stroke="white" strokeWidth="0.8" fill="none" opacity="0.25" />
        <ellipse cx="28" cy="10" rx="7" ry="3.5" fill={c} style={{ filter: 'brightness(1.05)' }} />
        <path d="M21 10 Q28 7 35 10" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
        <rect x="22" y="14" width="12" height="1.2" rx="0.6" fill="white" opacity="0.2" />
        <path d="M20 32 Q28 35 36 32" stroke="white" strokeWidth="0.6" fill="none" opacity="0.15" />
      </svg>
    );
  }
  if (category === 'アクセサリー') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <ellipse cx="28" cy="51" rx="10" ry="3" fill="#E5E7EB" opacity="0.4" />
        <circle cx="28" cy="26" r="14" fill="none" stroke={c} strokeWidth="3" />
        <circle cx="28" cy="26" r="10" fill="none" stroke={c} strokeWidth="1.5" opacity="0.4" />
        <circle cx="28" cy="12" r="4" fill={c} />
        <circle cx="28" cy="12" r="2.5" fill="white" opacity="0.4" />
        <circle cx="28" cy="26" r="3" fill={c} opacity="0.6" />
        <path d="M28 36 L28 46" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect x="14" y="14" width="28" height="28" rx="8" fill={c} opacity="0.8" />
      <rect x="18" y="18" width="20" height="20" rx="5" fill="white" opacity="0.2" />
    </svg>
  );
}

function RecommendedItemCard({ item, colorMap }: { item: RecommendedItemData; colorMap: Record<string, string> }) {
  const [expanded, setExpanded] = useState(false);

  function getHex(name: string): string {
    for (const [key, val] of Object.entries(colorMap)) {
      if (name.includes(key) || key.includes(name)) return val;
    }
    return '#E5E7EB';
  }

  function isLight(hex: string): boolean {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 200;
  }

  const primaryHex = item.colors.length > 0 ? getHex(item.colors[0]) : '#E5E7EB';
  const secondaryHex = item.colors.length > 1 ? getHex(item.colors[1]) : primaryHex;

  return (
    <div className="border border-neutral-100 rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-50 to-white hover:border-neutral-200 transition-colors">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div
            className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${primaryHex}18`, border: `1px solid ${primaryHex}30` }}
          >
            <ClothingIllustration category={item.category} primaryColor={primaryHex} secondaryColor={secondaryHex} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Tag size={8} />
                {item.category}
              </span>
            </div>
            <p className="text-sm font-bold text-neutral-900 leading-snug mb-1">{item.name}</p>
            <p className="text-xs text-neutral-500 leading-relaxed mb-2.5">{item.description}</p>
            <div className="flex items-center gap-1.5 mb-3">
              {item.colors.map((color, i) => {
                const hex = getHex(color);
                const light = isLight(hex);
                return (
                  <div key={i} className="flex items-center gap-1">
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: hex,
                        border: light ? '1px solid #D1D5DB' : 'none',
                      }}
                    />
                    <span className="text-[9px] text-neutral-500 font-medium">{color}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-1.5">
              <a
                href={`https://www.pinterest.jp/search/pins/?q=${encodeURIComponent(item.pinterestKeyword)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[10px] font-semibold bg-red-100 text-red-500 hover:bg-red-200 transition-colors px-2.5 py-1.5 rounded-lg"
              >
                <PinterestIcon />
                コーデ例を見る
              </a>
              <a
                href={`https://zozo.jp/search/?sex=women&keyword=${encodeURIComponent(item.zozoKeyword)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[10px] font-semibold bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors px-2.5 py-1.5 rounded-lg"
              >
                <ZozoIcon />
                商品を探す
              </a>
            </div>
          </div>
        </div>

        {item.brandExamples && item.brandExamples.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 w-full flex items-center justify-between px-3 py-2 bg-rose-50 border border-rose-100 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-100 transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <ShoppingBagIcon size={12} />
              具体的なブランド例を見る
            </span>
            <ChevronIcon expanded={expanded} />
          </button>
        )}
      </div>

      {expanded && item.brandExamples && (
        <div className="border-t border-rose-100 bg-rose-50/40 px-4 pb-4 pt-3">
          <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wider mb-2.5">こんなアイテムがおすすめ</p>
          <div className="flex flex-col gap-2">
            {item.brandExamples.map((b, i) => (
              <div key={i} className="bg-white rounded-xl border border-rose-100 p-3 flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-rose-500 mb-0.5">{b.brand}</p>
                  <p className="text-xs font-semibold text-neutral-800 leading-snug">{b.itemName}</p>
                </div>
                <div className="flex flex-col gap-1 flex-shrink-0">
                  <a
                    href={`https://zozo.jp/search/?sex=women&keyword=${encodeURIComponent(b.searchKeyword)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[9px] font-bold bg-neutral-800 text-white hover:bg-neutral-700 transition-colors px-2 py-1.5 rounded-lg whitespace-nowrap"
                  >
                    <ZozoIcon />
                    ZOZO
                  </a>
                  <a
                    href={`https://www.amazon.co.jp/s?k=${encodeURIComponent(b.searchKeyword)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[9px] font-bold bg-amber-400 text-neutral-900 hover:bg-amber-300 transition-colors px-2 py-1.5 rounded-lg whitespace-nowrap"
                  >
                    <AmazonIcon />
                    Amazon
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ShoppingBagIcon({ size }: { size: number }) {
  return <ShoppingBag size={size} />;
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function AmazonIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.076-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.055v-.379c0-.685.053-1.499-.349-2.092-.349-.538-1.019-.758-1.615-.758-1.097 0-2.073.565-2.311 1.729-.049.258-.243.512-.501.525l-2.818-.305c-.235-.053-.496-.243-.428-.605.647-3.415 3.733-4.442 6.497-4.442 1.409 0 3.251.376 4.362 1.44 1.414 1.32 1.278 3.082 1.278 4.999v4.529c0 1.362.565 1.96 1.097 2.697.188.26.229.57-.01.765-.595.49-1.648 1.396-2.226 1.904z"/>
    </svg>
  );
}
