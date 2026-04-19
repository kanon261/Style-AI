import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const MESSAGES = [
  'パーソナルカラーを分析中...',
  '似合うメイクを考えています...',
  'ファッションコーデを組み立て中...',
  'NGカラーを確認中...',
  'あなただけの提案を仕上げています...',
];

export default function LoadingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 1800);
    return () => clearInterval(msgInterval);
  }, []);

  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);
    return () => clearInterval(dotsInterval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8F5] flex flex-col items-center justify-center px-6">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-rose-100 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-300 to-orange-300 rounded-full animate-ping opacity-30" />
          <div className="absolute inset-2 bg-gradient-to-br from-rose-400 to-orange-400 rounded-full animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles size={32} className="text-white drop-shadow" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-neutral-900 mb-2">AIが分析中{dots}</h2>
        <p className="text-sm text-neutral-400 mb-8">少しだけお待ちください</p>

        <div className="bg-white border border-rose-100 rounded-2xl px-6 py-4 shadow-sm max-w-xs mx-auto min-h-[60px] flex items-center justify-center">
          <p className="text-sm text-rose-500 font-medium text-center transition-all duration-700">
            {MESSAGES[messageIndex]}
          </p>
        </div>

        <div className="mt-10 flex items-center gap-2 justify-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-rose-300 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
