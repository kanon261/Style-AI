import { useState, useEffect } from 'react';
import { ChevronLeft, Clock, ChevronRight, BarChart2 } from 'lucide-react';
import type { DiagnosisHistoryEntry, DiagnosisResult } from '../types/diagnosis';
import { loadDiagnosisHistory } from '../lib/share';

interface DiagnosisHistoryPageProps {
  sessionId: string;
  onViewResult: (result: DiagnosisResult) => void;
  onBack: () => void;
}

const SEASON_GRADIENTS: Record<string, string> = {
  spring: 'from-orange-400 to-rose-400',
  summer: 'from-sky-400 to-rose-300',
  autumn: 'from-amber-600 to-orange-500',
  winter: 'from-neutral-700 to-neutral-900',
};

const SEASON_BG: Record<string, string> = {
  spring: 'bg-gradient-to-br from-orange-50 to-rose-50 border-rose-100',
  summer: 'bg-gradient-to-br from-sky-50 to-rose-50 border-sky-100',
  autumn: 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100',
  winter: 'bg-gradient-to-br from-neutral-100 to-neutral-50 border-neutral-200',
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
}

function getSeasonCount(entries: DiagnosisHistoryEntry[]): Record<string, number> {
  const counts: Record<string, number> = { spring: 0, summer: 0, autumn: 0, winter: 0 };
  entries.forEach(e => { counts[e.result.season] = (counts[e.result.season] ?? 0) + 1; });
  return counts;
}

export default function DiagnosisHistoryPage({ sessionId, onViewResult, onBack }: DiagnosisHistoryPageProps) {
  const [history, setHistory] = useState<DiagnosisHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDiagnosisHistory(sessionId).then((data) => {
      setHistory(data);
      setLoading(false);
    });
  }, [sessionId]);

  const seasonCounts = getSeasonCount(history);
  const totalDiagnoses = history.length;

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
          <p className="text-xs text-neutral-400 font-medium">History</p>
          <h1 className="text-base font-bold text-neutral-900">診断履歴</h1>
        </div>
      </div>

      <div className="px-4 pt-5 space-y-4">
        {totalDiagnoses > 0 && (
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={16} className="text-rose-400" />
              <h3 className="font-bold text-neutral-900 text-sm">シーズン分布</h3>
              <span className="ml-auto text-xs text-neutral-400">{totalDiagnoses}回診断済み</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { key: 'spring', label: 'Spring', count: seasonCounts.spring },
                { key: 'summer', label: 'Summer', count: seasonCounts.summer },
                { key: 'autumn', label: 'Autumn', count: seasonCounts.autumn },
                { key: 'winter', label: 'Winter', count: seasonCounts.winter },
              ].map((s) => (
                <div key={s.key} className="text-center">
                  <div className={`h-2 rounded-full mb-1.5 bg-gradient-to-r ${SEASON_GRADIENTS[s.key]}`}
                    style={{ opacity: totalDiagnoses > 0 ? 0.3 + (s.count / totalDiagnoses) * 0.7 : 0.3 }}
                  />
                  <p className="text-lg font-bold text-neutral-900">{s.count}</p>
                  <p className="text-[10px] text-neutral-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-center">
            <div className="w-8 h-8 border-2 border-rose-300 border-t-rose-500 rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm text-neutral-400">読み込み中...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-center">
            <Clock size={32} className="text-neutral-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-neutral-600 mb-1">診断履歴がありません</p>
            <p className="text-xs text-neutral-400">診断を行うと自動的に記録されます</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
            {history.map((entry, i) => (
              <button
                key={entry.id}
                onClick={() => onViewResult(entry.result)}
                className={`w-full flex items-center gap-3 p-4 text-left hover:bg-neutral-50 transition-colors ${
                  i < history.length - 1 ? 'border-b border-neutral-100' : ''
                }`}
              >
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${SEASON_GRADIENTS[entry.result.season]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-bold">{entry.result.season.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-800 truncate">{entry.result.type}</p>
                  <p className="text-xs text-neutral-400">{entry.result.seasonLabel} · {entry.result.bodyTypeLabel}</p>
                  <p className="text-[10px] text-neutral-300 mt-0.5">{formatDate(entry.diagnosedAt)}</p>
                </div>
                <div className={`px-2 py-1 rounded-lg text-[10px] font-semibold ${SEASON_BG[entry.result.season]} flex-shrink-0`}>
                  <ChevronRight size={14} className="text-neutral-400" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
