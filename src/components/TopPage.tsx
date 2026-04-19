import { Sparkles, Star, Heart, Zap, Sun, ShoppingBag, Clock, Users } from 'lucide-react';

interface TopPageProps {
  onStart: () => void;
}

export default function TopPage({ onStart }: TopPageProps) {
  return (
    <div className="min-h-screen bg-[#FFF8F5] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-amber-50 rounded-full blur-2xl opacity-40 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <header className="relative z-10 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-orange-400 rounded-lg flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold text-neutral-900 tracking-tight">StyleAI</span>
        </div>
        <span className="text-xs text-rose-400 font-medium bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
          Beta
        </span>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 bg-white border border-rose-100 text-rose-500 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
          <Star size={12} fill="currentColor" />
          AIがあなたの「似合う」を分析
          <Star size={12} fill="currentColor" />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 leading-tight mb-4 tracking-tight">
          あなただけの
          <br />
          <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-orange-400 bg-clip-text text-transparent">
            「似合う」
          </span>
          を
          <br />
          見つけよう
        </h1>

        <p className="text-neutral-500 text-base md:text-lg max-w-sm leading-relaxed mb-10">
          簡単な質問に答えるだけで、AIがあなたにピッタリのメイク・ファッションを提案します。
        </p>

        <button
          onClick={onStart}
          className="group relative bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-lg px-10 py-4 rounded-2xl shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="flex items-center gap-2">
            <Sparkles size={20} />
            診断スタート
          </span>
          <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        <p className="mt-4 text-xs text-neutral-400">無料・登録不要・約3分で完了</p>
      </main>

      <section className="relative z-10 px-6 pb-12 pt-4 space-y-3">
        <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
          {[
            { icon: <Sparkles size={18} className="text-rose-400" />, label: 'パーソナルカラー', desc: 'イエベ・ブルベ診断' },
            { icon: <Heart size={18} className="text-orange-400" />, label: '骨格診断', desc: '似合うシルエット' },
            { icon: <Zap size={18} className="text-amber-400" />, label: 'シェア機能', desc: '結果をURLで共有' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-neutral-100 hover:border-rose-100 transition-colors">
              <div className="flex justify-center mb-2">{item.icon}</div>
              <p className="text-xs font-semibold text-neutral-800">{item.label}</p>
              <p className="text-[10px] text-neutral-400 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="max-w-sm mx-auto">
          <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-2 px-1">診断後に使える機能</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: <Sun size={15} className="text-amber-500" />, label: '今日のコーデ提案', desc: '天気×シーン別に毎日提案', bg: 'bg-amber-50 border-amber-100' },
              { icon: <ShoppingBag size={15} className="text-emerald-500" />, label: 'ワードローブ管理', desc: '手持ちアイテムの相性チェック', bg: 'bg-emerald-50 border-emerald-100' },
              { icon: <Clock size={15} className="text-sky-500" />, label: '診断履歴', desc: '季節変化をトラッキング', bg: 'bg-sky-50 border-sky-100' },
              { icon: <Users size={15} className="text-rose-400" />, label: '2人診断', desc: 'ペアコーデ相性チェック', bg: 'bg-rose-50 border-rose-100' },
            ].map((item) => (
              <div key={item.label} className={`${item.bg} rounded-2xl p-3 border shadow-sm`}>
                <div className="flex items-center gap-1.5 mb-1">
                  {item.icon}
                  <p className="text-xs font-bold text-neutral-800">{item.label}</p>
                </div>
                <p className="text-[10px] text-neutral-400 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
