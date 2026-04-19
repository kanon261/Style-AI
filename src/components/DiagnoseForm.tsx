import { useState } from 'react';
import { ChevronLeft, Sparkles, Check } from 'lucide-react';
import type { DiagnosisInput, BodyType } from '../types/diagnosis';

interface DiagnoseFormProps {
  onSubmit: (input: DiagnosisInput) => void;
  onBack: () => void;
}

const EYE_COLORS = [
  { value: 'ブラック・黒', label: 'ブラック', color: '#2D1A0E' },
  { value: 'ダークブラウン', label: 'ダークブラウン', color: '#4A2C17' },
  { value: 'ブラウン', label: 'ブラウン', color: '#7B4A2D' },
  { value: 'ライトブラウン', label: 'ライトブラウン', color: '#A06840' },
  { value: 'グレイッシュブラウン', label: 'グレイッシュ', color: '#7A7068' },
];

const HAIR_COLORS = [
  { value: 'ブラック・黒髪', label: 'ブラック', color: '#1C1008' },
  { value: 'ダークブラウン', label: 'ダークブラウン', color: '#3D2B1A' },
  { value: 'ブラウン', label: 'ブラウン', color: '#7B4A2D' },
  { value: 'ライトブラウン', label: 'ライトブラウン', color: '#A87C52' },
  { value: 'アッシュブラウン', label: 'アッシュ', color: '#7A7068' },
  { value: 'ゴールドブラウン', label: 'ゴールド', color: '#C49A4C' },
];

const STYLES = [
  { value: 'ガーリー', label: 'ガーリー', desc: 'フリル・レース・リボン' },
  { value: 'カジュアル', label: 'カジュアル', desc: '楽で動きやすい' },
  { value: 'フェミニン', label: 'フェミニン', desc: '女性らしく上品に' },
  { value: 'ストリート', label: 'ストリート', desc: 'トレンド感ある都会的' },
  { value: 'ヴィンテージ', label: 'ヴィンテージ', desc: '古着・レトロな雰囲気' },
  { value: 'ミニマル', label: 'ミニマル', desc: 'シンプルで洗練された' },
];

const BODY_TYPES: { value: BodyType; label: string; desc: string; features: string[] }[] = [
  {
    value: 'straight',
    label: 'ストレート',
    desc: 'メリハリボディ',
    features: ['上半身に厚みがある', 'バストが高い位置', 'くびれがはっきり'],
  },
  {
    value: 'wave',
    label: 'ウェーブ',
    desc: '曲線美ボディ',
    features: ['華奢で柔らかい体型', 'ウエストが細い', '下半身に丸みがある'],
  },
  {
    value: 'natural',
    label: 'ナチュラル',
    desc: 'フレームボディ',
    features: ['肩幅がある', '骨格がしっかりしている', '関節や骨が目立つ'],
  },
];

export default function DiagnoseForm({ onSubmit, onBack }: DiagnoseFormProps) {
  const [input, setInput] = useState<DiagnosisInput>({
    undertone: '',
    brightness: '',
    eyeColor: '',
    hairColor: '',
    faceImpression: '',
    bodyType: '',
    style: '',
    concerns: '',
  });

  const requiredFields = ['undertone', 'brightness', 'eyeColor', 'hairColor', 'faceImpression', 'bodyType'] as const;
  const answeredRequired = requiredFields.filter((k) => !!input[k]).length;
  const progress = (answeredRequired / requiredFields.length) * 100;
  const canSubmit = requiredFields.every((k) => !!input[k]);

  return (
    <div className="min-h-screen bg-[#FFF8F5] flex flex-col">
      <header className="sticky top-0 z-10 bg-[#FFF8F5]/95 backdrop-blur-sm px-6 py-4 flex items-center gap-3 border-b border-rose-100">
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-neutral-200 hover:border-rose-200 transition-colors flex-shrink-0"
        >
          <ChevronLeft size={18} className="text-neutral-500" />
        </button>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-neutral-500 font-medium">パーソナルカラー診断</span>
            <span className="text-xs text-rose-400 font-semibold">{answeredRequired} / {requiredFields.length} 回答済み</span>
          </div>
          <div className="h-1.5 bg-rose-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-400 to-orange-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 py-6 flex flex-col gap-5 max-w-lg mx-auto w-full pb-32">

        <QuestionCard
          number={1}
          label="Undertone"
          title="肌のアンダートーンは？"
          hint="手首の血管の色で確認できます"
          answered={!!input.undertone}
          required
        >
          <div className="flex flex-col gap-3">
            <ChoiceButton
              selected={input.undertone === 'yellow'}
              onClick={() => setInput({ ...input, undertone: 'yellow' })}
              accent="amber"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #F5C07A, #E8A857)' }}>☀️</div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">イエローベース（イエベ）</p>
                  <p className="text-xs text-neutral-500 mt-0.5">手首の血管が緑っぽく見える・黄みがかった肌</p>
                </div>
              </div>
            </ChoiceButton>
            <ChoiceButton
              selected={input.undertone === 'blue'}
              onClick={() => setInput({ ...input, undertone: 'blue' })}
              accent="sky"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #93C5FD, #60A5FA)' }}>🌙</div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">ブルーベース（ブルベ）</p>
                  <p className="text-xs text-neutral-500 mt-0.5">手首の血管が青・紫っぽく見える・ピンクがかった肌</p>
                </div>
              </div>
            </ChoiceButton>
          </div>
        </QuestionCard>

        <QuestionCard
          number={2}
          label="Brightness"
          title="肌の明るさは？"
          hint="全体的な肌トーンの明暗"
          answered={!!input.brightness}
          required
        >
          <div className="flex flex-col gap-3">
            <ChoiceButton
              selected={input.brightness === 'bright'}
              onClick={() => setInput({ ...input, brightness: 'bright' })}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1 flex-shrink-0">
                  {['#FDDCCC', '#F5C5A3', '#EAAD88'].map((c, i) => (
                    <div key={i} className="w-7 h-7 rounded-full border border-white shadow-sm" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">明るめ・色白</p>
                  <p className="text-xs text-neutral-500 mt-0.5">透明感があり肌が明るい</p>
                </div>
              </div>
            </ChoiceButton>
            <ChoiceButton
              selected={input.brightness === 'dark'}
              onClick={() => setInput({ ...input, brightness: 'dark' })}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1 flex-shrink-0">
                  {['#C4875A', '#A8694A', '#8C5038'].map((c, i) => (
                    <div key={i} className="w-7 h-7 rounded-full border border-white shadow-sm" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">やや暗め・健康的</p>
                  <p className="text-xs text-neutral-500 mt-0.5">深みがあり日焼けしやすい</p>
                </div>
              </div>
            </ChoiceButton>
          </div>
        </QuestionCard>

        <QuestionCard
          number={3}
          label="Eye Color"
          title="瞳の色は？"
          hint="ナチュラルな状態（コンタクトなし）で"
          answered={!!input.eyeColor}
          required
        >
          <div className="grid grid-cols-1 gap-2">
            {EYE_COLORS.map((eye) => (
              <ChoiceButton
                key={eye.value}
                selected={input.eyeColor === eye.value}
                onClick={() => setInput({ ...input, eyeColor: eye.value })}
                compact
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 shadow-inner border-2 border-white"
                    style={{ backgroundColor: eye.color }}
                  />
                  <p className="font-semibold text-neutral-800 text-sm">{eye.label}</p>
                </div>
              </ChoiceButton>
            ))}
          </div>
        </QuestionCard>

        <QuestionCard
          number={4}
          label="Hair Color"
          title="髪の色は？"
          hint="現在の髪色で選んでください"
          answered={!!input.hairColor}
          required
        >
          <div className="grid grid-cols-1 gap-2">
            {HAIR_COLORS.map((hair) => (
              <ChoiceButton
                key={hair.value}
                selected={input.hairColor === hair.value}
                onClick={() => setInput({ ...input, hairColor: hair.value })}
                compact
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 shadow-inner border-2 border-white"
                    style={{ backgroundColor: hair.color }}
                  />
                  <p className="font-semibold text-neutral-800 text-sm">{hair.label}</p>
                </div>
              </ChoiceButton>
            ))}
          </div>
        </QuestionCard>

        <QuestionCard
          number={5}
          label="Face Impression"
          title="顔の印象は？"
          hint="パーツの輪郭・全体の雰囲気で判断して"
          answered={!!input.faceImpression}
          required
        >
          <div className="flex flex-col gap-3">
            <ChoiceButton
              selected={input.faceImpression === 'soft'}
              onClick={() => setInput({ ...input, faceImpression: 'soft' })}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 flex-shrink-0 flex items-center justify-center text-xl">🌸</div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">ソフト・丸みがある</p>
                  <p className="text-xs text-neutral-500 mt-0.5">目が丸い・輪郭が曲線的・柔らかく可愛い印象</p>
                </div>
              </div>
            </ChoiceButton>
            <ChoiceButton
              selected={input.faceImpression === 'sharp'}
              onClick={() => setInput({ ...input, faceImpression: 'sharp' })}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 flex-shrink-0 flex items-center justify-center text-xl">💎</div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">シャープ・直線的</p>
                  <p className="text-xs text-neutral-500 mt-0.5">目が切れ長・輪郭が直線的・クールで大人っぽい</p>
                </div>
              </div>
            </ChoiceButton>
          </div>
        </QuestionCard>

        <QuestionCard
          number={6}
          label="Body Type"
          title="骨格タイプは？"
          hint="わからない場合は近いものを選んでOK"
          answered={!!input.bodyType}
          required
        >
          <div className="flex flex-col gap-3">
            {BODY_TYPES.map((bt) => (
              <ChoiceButton
                key={bt.value}
                selected={input.bodyType === bt.value}
                onClick={() => setInput({ ...input, bodyType: bt.value })}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <p className="font-bold text-neutral-900 text-sm">{bt.label}</p>
                    <span className="text-xs font-medium text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">{bt.desc}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {bt.features.map((f, i) => (
                      <span key={i} className="text-xs text-neutral-600 bg-neutral-50 border border-neutral-200 px-2 py-0.5 rounded-full">{f}</span>
                    ))}
                  </div>
                </div>
              </ChoiceButton>
            ))}
          </div>
        </QuestionCard>

        <QuestionCard
          number={7}
          label="Style"
          title="好きなファッション系統は？"
          hint="任意・スキップしてもOK"
          answered={!!input.style}
          required={false}
        >
          <div className="grid grid-cols-2 gap-2">
            {STYLES.map((style) => (
              <button
                key={style.value}
                onClick={() => setInput({ ...input, style: input.style === style.value ? '' : style.value })}
                className={`relative p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                  input.style === style.value
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-neutral-100 bg-white hover:border-rose-200'
                }`}
              >
                <p className="font-semibold text-neutral-800 text-sm">{style.label}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{style.desc}</p>
                {input.style === style.value && (
                  <div className="absolute top-2 right-2 w-4 h-4 bg-rose-400 rounded-full flex items-center justify-center">
                    <Check size={9} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </QuestionCard>

        <QuestionCard
          number={8}
          label="Concerns"
          title="スタイルの悩みはある？"
          hint="任意・スキップしてもOK"
          answered={!!input.concerns}
          required={false}
        >
          <textarea
            value={input.concerns}
            onChange={(e) => setInput({ ...input, concerns: e.target.value })}
            placeholder="例：ファンデが浮く、アイシャドウが馴染まない、似合う服が分からない..."
            rows={4}
            className="w-full p-3.5 bg-white border-2 border-neutral-100 rounded-xl text-sm text-neutral-800 placeholder-neutral-300 focus:outline-none focus:border-rose-300 transition-colors resize-none"
          />
          {input.concerns && (
            <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mt-2">
              悩みを書くほど、より具体的な提案ができます
            </p>
          )}
        </QuestionCard>

      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-neutral-100 px-5 py-4 safe-area-bottom">
        <div className="max-w-lg mx-auto">
          {!canSubmit && (
            <p className="text-center text-xs text-neutral-400 mb-3">
              必須項目（Q1〜Q6）をすべて選択してください（あと {requiredFields.length - answeredRequired} 問）
            </p>
          )}
          <button
            onClick={() => canSubmit && onSubmit(input)}
            disabled={!canSubmit}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-base py-4 rounded-2xl shadow-md shadow-rose-200 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-rose-300 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles size={18} />
            診断する
          </button>
        </div>
      </div>
    </div>
  );
}

interface QuestionCardProps {
  number: number;
  label: string;
  title: string;
  hint: string;
  answered: boolean;
  required: boolean;
  children: React.ReactNode;
}

function QuestionCard({ number, label, title, hint, answered, required, children }: QuestionCardProps) {
  return (
    <div className={`bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
      answered ? 'border-rose-200 shadow-sm shadow-rose-100' : 'border-neutral-100'
    }`}>
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
              answered ? 'bg-rose-400 text-white' : 'bg-neutral-100 text-neutral-500'
            }`}>
              {answered ? <Check size={13} strokeWidth={3} /> : number}
            </div>
            <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">{label}</p>
          </div>
          {!required && (
            <span className="text-[10px] font-medium text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">任意</span>
          )}
          {required && !answered && (
            <span className="text-[10px] font-medium text-rose-400 bg-rose-50 px-2 py-0.5 rounded-full">必須</span>
          )}
        </div>
        <h3 className="text-lg font-bold text-neutral-900 leading-snug mb-0.5">{title}</h3>
        <p className="text-xs text-neutral-400 mb-4">{hint}</p>
        {children}
      </div>
    </div>
  );
}

interface ChoiceButtonProps {
  selected: boolean;
  onClick: () => void;
  accent?: 'rose' | 'sky' | 'amber';
  compact?: boolean;
  children: React.ReactNode;
}

function ChoiceButton({ selected, onClick, accent = 'rose', compact = false, children }: ChoiceButtonProps) {
  const accentStyles: Record<string, string> = {
    rose: 'border-rose-400 bg-rose-50',
    sky: 'border-sky-400 bg-sky-50',
    amber: 'border-amber-400 bg-amber-50',
  };
  const hoverStyles: Record<string, string> = {
    rose: 'hover:border-rose-200',
    sky: 'hover:border-sky-200',
    amber: 'hover:border-amber-200',
  };
  const checkStyles: Record<string, string> = {
    rose: 'bg-rose-400',
    sky: 'bg-sky-400',
    amber: 'bg-amber-400',
  };

  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left border-2 rounded-xl transition-all duration-200 ${compact ? 'p-3' : 'p-4'} ${
        selected ? accentStyles[accent] : `border-neutral-100 bg-white ${hoverStyles[accent]}`
      }`}
    >
      {children}
      {selected && (
        <div className={`absolute top-2.5 right-2.5 w-5 h-5 ${checkStyles[accent]} rounded-full flex items-center justify-center`}>
          <Check size={11} className="text-white" strokeWidth={3} />
        </div>
      )}
    </button>
  );
}
