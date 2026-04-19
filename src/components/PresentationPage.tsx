import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    type: 'title',
  },
  {
    id: 2,
    type: 'problem',
  },
  {
    id: 3,
    type: 'product',
  },
  {
    id: 4,
    type: 'features',
  },
  {
    id: 5,
    type: 'sns',
  },
  {
    id: 6,
    type: 'future',
  },
  {
    id: 7,
    type: 'reflection',
  },
];

function TitleSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-12">
      <div className="mb-6">
        <span className="inline-block bg-rose-100 text-rose-600 text-sm font-semibold px-4 py-1 rounded-full tracking-widest uppercase mb-6">
          Intern Project 2026
        </span>
      </div>
      <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tight">
        Style<span className="text-rose-500">AI</span>
      </h1>
      <p className="text-2xl text-slate-500 font-light mb-10">
        AIが診断する、あなただけのパーソナルカラー&骨格スタイル
      </p>
      <div className="flex gap-6 text-slate-400 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 inline-block"></span>パーソナルカラー診断
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>骨格診断
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400 inline-block"></span>カップル診断
        </span>
      </div>
    </div>
  );
}

function ProblemSlide() {
  const problems = [
    {
      icon: '?',
      color: 'bg-rose-50 text-rose-500',
      title: '似合う色がわからない',
      desc: '毎朝何を着ればいいか迷い、服を持っているのに「着る服がない」と感じる',
    },
    {
      icon: '?',
      color: 'bg-amber-50 text-amber-500',
      title: 'プロ診断は高額・予約困難',
      desc: 'サロンでの骨格・パーソナルカラー診断は1〜3万円以上かかり、気軽に受けられない',
    },
    {
      icon: '?',
      color: 'bg-sky-50 text-sky-500',
      title: '診断結果を活かせない',
      desc: '診断を受けても具体的なコーディネートや買い物への落とし込み方がわからない',
    },
  ];

  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">2 / 解決したい課題</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">こんな悩み、ありませんか？</h2>
      </div>
      <div className="flex flex-col gap-5 flex-1 justify-center">
        {problems.map((p, i) => (
          <div key={i} className="flex items-start gap-5 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black flex-shrink-0 ${p.color}`}>
              {p.icon}
            </div>
            <div>
              <div className="font-bold text-slate-800 text-lg mb-1">{p.title}</div>
              <div className="text-slate-500 text-sm leading-relaxed">{p.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductSlide() {
  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 / プロダクト概要</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">StyleAI とは</h2>
      </div>
      <div className="flex gap-8 flex-1 items-center">
        <div className="flex-1">
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            8つの質問に答えるだけで、<strong className="text-slate-900">パーソナルカラー</strong>（春・夏・秋・冬）と
            <strong className="text-slate-900">骨格タイプ</strong>（ストレート・ウェーブ・ナチュラル）を
            AIが瞬時に診断するWebアプリです。
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: '診断所要時間', value: '約1分' },
              { label: '費用', value: '完全無料' },
              { label: '診断パターン', value: '12タイプ' },
              { label: 'デバイス対応', value: 'スマホ・PC' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="text-xs text-slate-400 mb-1">{item.label}</div>
                <div className="text-xl font-black text-slate-900">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-64 flex-shrink-0">
          <div className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-3xl p-8 border border-rose-100 text-center">
            <div className="text-5xl font-black text-rose-500 mb-3">AI</div>
            <div className="text-sm text-slate-500 leading-relaxed">
              アンダートーン・明度・目の色・髪色・顔の印象から<br />
              <span className="font-semibold text-slate-700">4シーズンを判定</span>
            </div>
            <div className="mt-4 pt-4 border-t border-rose-100 text-sm text-slate-500 leading-relaxed">
              体型特徴から<br />
              <span className="font-semibold text-slate-700">骨格3タイプを判定</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturesSlide() {
  const features = [
    {
      color: 'from-rose-400 to-pink-500',
      icon: '?',
      title: 'パーソナルカラー＋骨格診断',
      desc: 'メイク提案・推奨カラーパレット・NGアイテムまで網羅',
    },
    {
      color: 'from-amber-400 to-orange-400',
      icon: '?',
      title: '今日のコーデ提案',
      desc: '天気・シーン別に最適なコーディネートをその日の状況に合わせて提案',
    },
    {
      color: 'from-sky-400 to-blue-500',
      icon: '?',
      title: 'ワードローブ管理',
      desc: '持ち服を登録すると診断結果との相性を自動判定',
    },
    {
      color: 'from-emerald-400 to-teal-500',
      icon: '?',
      title: 'カップル診断',
      desc: '2人の診断結果から相性・共通カラー・ペアコーデを提案',
    },
    {
      color: 'from-violet-400 to-purple-500',
      icon: '?',
      title: '診断履歴',
      desc: '過去の診断結果を振り返り、スタイルの変化を追跡',
    },
    {
      color: 'from-slate-400 to-slate-500',
      icon: '?',
      title: 'SNSシェア',
      desc: 'URLを共有するだけで診断結果を友人・SNSに公開',
    },
  ];

  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-6">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 / プロダクト機能一覧</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">6つの主要機能</h2>
      </div>
      <div className="grid grid-cols-3 gap-4 flex-1 content-center">
        {features.map((f, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-2">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-lg text-white font-bold flex-shrink-0`}>
              {String(i + 1)}
            </div>
            <div className="font-bold text-slate-800 text-sm">{f.title}</div>
            <div className="text-slate-500 text-xs leading-relaxed">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SnsSlide() {
  const ideas = [
    {
      platform: 'X (Twitter)',
      color: 'bg-slate-900 text-white',
      intent: '拡散性重視',
      copy: '「あなたは何タイプ？」診断系コンテンツとして投稿。結果URLをシェアすることで自然にバイラル拡散を狙う',
      hashtags: ['#パーソナルカラー診断', '#骨格診断', '#StyleAI'],
    },
    {
      platform: 'Instagram',
      color: 'bg-gradient-to-r from-rose-500 to-amber-400 text-white',
      intent: 'ビジュアル訴求',
      copy: '診断結果のカラーパレットや推奨コーデを画像化してリール投稿。「保存して使える」コンテンツとして認知拡大',
      hashtags: ['#パーソナルカラー', '#コーデ診断', '#骨格ストレート'],
    },
    {
      platform: 'TikTok',
      color: 'bg-sky-950 text-white',
      intent: 'Z世代へのリーチ',
      copy: '「診断やってみた」形式の動画でアプリ体験を見せる。短時間で結果が出るUIの良さをそのまま動画コンテンツ化',
      hashtags: ['#診断系', '#ファッション診断', '#styleai'],
    },
  ];

  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-6">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">4 / SNS展開アイデア</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">どんな意図で投稿するか</h2>
      </div>
      <div className="flex flex-col gap-4 flex-1 justify-center">
        {ideas.map((item, i) => (
          <div key={i} className="flex gap-4 items-start bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className={`px-3 py-2 rounded-xl text-xs font-bold flex-shrink-0 ${item.color} min-w-24 text-center`}>
              {item.platform}
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-rose-500 mb-1">{item.intent}</div>
              <p className="text-sm text-slate-600 leading-relaxed mb-2">{item.copy}</p>
              <div className="flex gap-2 flex-wrap">
                {item.hashtags.map((tag, j) => (
                  <span key={j} className="text-xs bg-slate-100 text-slate-500 rounded-full px-3 py-0.5">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FutureSlide() {
  const items = [
    {
      phase: 'Next',
      color: 'border-rose-300 bg-rose-50',
      labelColor: 'text-rose-500',
      title: 'AIによる写真診断',
      desc: '自撮り写真をアップロードするだけで自動診断。質問回答不要のゼロクリック体験を目指す',
    },
    {
      phase: 'Future',
      color: 'border-amber-300 bg-amber-50',
      labelColor: 'text-amber-500',
      title: 'ECサイト連携・アフィリエイト',
      desc: '推奨アイテムをZOZOTOWN・Amazonと連携し、診断結果から直接購入導線へ。収益化モデルの確立',
    },
    {
      phase: 'Vision',
      color: 'border-sky-300 bg-sky-50',
      labelColor: 'text-sky-500',
      title: 'パーソナルスタイリストAI',
      desc: 'ワードローブデータを蓄積し、日々のコーデを自動提案する"デジタルスタイリスト"へ進化',
    },
  ];

  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">5 / プロダクトの展望</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">これからの StyleAI</h2>
      </div>
      <div className="flex flex-col gap-5 flex-1 justify-center">
        {items.map((item, i) => (
          <div key={i} className={`rounded-2xl border-2 p-6 ${item.color}`}>
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${item.labelColor}`}>{item.phase}</span>
              <span className="font-bold text-slate-800 text-lg">{item.title}</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReflectionSlide() {
  return (
    <div className="flex flex-col h-full px-14 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">6 / インターンの感想</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2">振り返り・学び</h2>
      </div>
      <div className="grid grid-cols-2 gap-6 flex-1 content-center">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="text-rose-500 font-bold text-sm mb-3 flex items-center gap-2">
            <span className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center text-xs">+</span>
            よかったこと
          </div>
          <ul className="text-slate-600 text-sm space-y-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-rose-300 mt-0.5">-</span>ゼロからプロダクトを形にする経験ができた</li>
            <li className="flex items-start gap-2"><span className="text-rose-300 mt-0.5">-</span>ユーザー視点でUI/UXを考える習慣が身についた</li>
            <li className="flex items-start gap-2"><span className="text-rose-300 mt-0.5">-</span>AIを活用した診断ロジックの設計に挑戦できた</li>
          </ul>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="text-amber-500 font-bold text-sm mb-3 flex items-center gap-2">
            <span className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center text-xs">!</span>
            難しかったこと
          </div>
          <ul className="text-slate-600 text-sm space-y-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-amber-300 mt-0.5">-</span>診断精度とUXのバランス調整</li>
            <li className="flex items-start gap-2"><span className="text-amber-300 mt-0.5">-</span>匿名ユーザーのデータ管理・セキュリティ設計</li>
            <li className="flex items-start gap-2"><span className="text-amber-300 mt-0.5">-</span>機能の優先順位を絞り込む意思決定</li>
          </ul>
        </div>
        <div className="col-span-2 bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-6 border border-rose-100">
          <div className="text-slate-700 font-bold text-sm mb-2">総括</div>
          <p className="text-slate-600 text-sm leading-relaxed">
            「誰もが気軽にプロ品質のスタイル診断を受けられる」というビジョンのもと、診断からコーデ提案・ワードローブ管理までの一気通貫な体験を実装できた。
            今後はより精度の高いAI診断と購買導線の整備を進め、ファッション領域のパーソナライゼーションを加速させたい。
          </p>
        </div>
      </div>
    </div>
  );
}

const slideComponents: Record<string, JSX.Element> = {
  title: <TitleSlide />,
  problem: <ProblemSlide />,
  product: <ProductSlide />,
  features: <FeaturesSlide />,
  sns: <SnsSlide />,
  future: <FutureSlide />,
  reflection: <ReflectionSlide />,
};

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(slides.length - 1, c + 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const slide = slides[current];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          style={{ aspectRatio: '16/9', minHeight: '480px' }}
        >
          <div className="relative h-full flex flex-col">
            <div className="absolute top-5 right-7 flex items-center gap-2 z-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === current ? 'bg-rose-500 w-4' : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
            <div className="flex-1">
              {slideComponents[slide.type]}
            </div>
            <div className="flex items-center justify-between px-8 py-4 border-t border-slate-50">
              <span className="text-xs text-slate-300 font-medium">StyleAI — Intern Demo 2026</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  disabled={current === 0}
                  className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs text-slate-400 w-12 text-center">
                  {current + 1} / {slides.length}
                </span>
                <button
                  onClick={next}
                  disabled={current === slides.length - 1}
                  className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-slate-400">
          キーボードの左右矢印キーでもスライドを切り替えられます
        </div>
      </div>
    </div>
  );
}
