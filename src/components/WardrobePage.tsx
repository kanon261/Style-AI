import { useState, useEffect } from 'react';
import { ChevronLeft, Plus, Trash2, Check, X, ShoppingBag } from 'lucide-react';
import type { DiagnosisResult, WardrobeItem } from '../types/diagnosis';
import { saveWardrobeItem, loadWardrobeItems, deleteWardrobeItem } from '../lib/share';

interface WardrobePageProps {
  result: DiagnosisResult;
  sessionId: string;
  onBack: () => void;
}

const CATEGORIES = [
  { value: 'tops', label: 'トップス' },
  { value: 'bottoms', label: 'ボトムス' },
  { value: 'dress', label: 'ワンピース' },
  { value: 'outer', label: 'アウター' },
  { value: 'accessory', label: 'アクセサリー' },
] as const;

const PRESET_COLORS = [
  { label: 'ホワイト', hex: '#F5F5F5' },
  { label: 'アイボリー', hex: '#FFFFF0' },
  { label: 'ベージュ', hex: '#F5DEB3' },
  { label: 'キャメル', hex: '#C19A6B' },
  { label: 'ブラウン', hex: '#8B4513' },
  { label: 'ブラック', hex: '#2D2D2D' },
  { label: 'グレー', hex: '#9E9E9E' },
  { label: 'ネイビー', hex: '#1C2E5A' },
  { label: 'ブルー', hex: '#3B82F6' },
  { label: 'グリーン', hex: '#4CAF50' },
  { label: 'オリーブ', hex: '#6B7C45' },
  { label: 'レッド', hex: '#EF4444' },
  { label: 'ピンク', hex: '#F48FB1' },
  { label: 'コーラル', hex: '#FF6B6B' },
  { label: 'オレンジ', hex: '#F97316' },
  { label: 'イエロー', hex: '#FBBF24' },
  { label: 'テラコッタ', hex: '#C36A2D' },
  { label: 'バーガンディ', hex: '#800020' },
  { label: 'ラベンダー', hex: '#C5A8D4' },
  { label: 'マスタード', hex: '#D4A017' },
];

function checkCompatibility(itemColor: string, fashionColors: string[]): boolean {
  return fashionColors.some(fc =>
    fc.includes(itemColor) || itemColor.includes(fc) ||
    fc.toLowerCase() === itemColor.toLowerCase()
  );
}

export default function WardrobePage({ result, sessionId, onBack }: WardrobePageProps) {
  const [items, setItems] = useState<WardrobeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<WardrobeItem['category']>('tops');
  const [newColor, setNewColor] = useState('');
  const [newColorHex, setNewColorHex] = useState('#E5E7EB');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadWardrobeItems(sessionId).then((data) => {
      const withCompat = data.map(item => ({
        ...item,
        isCompatible: checkCompatibility(item.color, result.fashionColors),
      }));
      setItems(withCompat);
      setLoading(false);
    });
  }, [sessionId, result.fashionColors]);

  const handleAdd = async () => {
    if (!newName.trim() || !newColor) return;
    setSaving(true);
    const saved = await saveWardrobeItem(sessionId, {
      name: newName.trim(),
      category: newCategory,
      color: newColor,
      colorHex: newColorHex,
    });
    if (saved) {
      setItems(prev => [{
        ...saved,
        isCompatible: checkCompatibility(saved.color, result.fashionColors),
      }, ...prev]);
    }
    setNewName('');
    setNewColor('');
    setNewColorHex('#E5E7EB');
    setShowAddForm(false);
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    await deleteWardrobeItem(id);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const compatible = items.filter(i => i.isCompatible);
  const incompatible = items.filter(i => !i.isCompatible);

  return (
    <div className="min-h-screen bg-[#FFF8F5] pb-8">
      <div className="sticky top-0 z-10 bg-[#FFF8F5]/95 backdrop-blur-sm border-b border-rose-100 px-6 py-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-neutral-200 hover:border-rose-200 transition-colors"
        >
          <ChevronLeft size={18} className="text-neutral-500" />
        </button>
        <div className="flex-1">
          <p className="text-xs text-neutral-400 font-medium">Wardrobe</p>
          <h1 className="text-base font-bold text-neutral-900">アイテム相性チェック</h1>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-1.5 bg-gradient-to-r from-rose-400 to-orange-400 text-white text-xs font-semibold px-3 py-1.5 rounded-full"
        >
          <Plus size={13} />
          追加
        </button>
      </div>

      <div className="px-4 pt-5 space-y-4">
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-neutral-100">
          <p className="text-xs font-semibold text-neutral-500 mb-2">あなたの得意カラー</p>
          <div className="flex flex-wrap gap-1.5">
            {result.fashionColors.map((c, i) => (
              <span key={i} className="text-xs text-neutral-700 bg-neutral-50 border border-neutral-200 px-2.5 py-1 rounded-full font-medium">{c}</span>
            ))}
          </div>
        </div>

        {showAddForm && (
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-rose-100 animate-[fadeIn_0.3s_ease-out]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-neutral-900 text-sm">アイテムを追加</h3>
              <button onClick={() => setShowAddForm(false)} className="text-neutral-400 hover:text-neutral-600">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-neutral-600 block mb-1">アイテム名</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例：白Tシャツ"
                  className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-rose-300 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-600 block mb-1">カテゴリ</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setNewCategory(cat.value)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                        newCategory === cat.value
                          ? 'bg-rose-400 text-white border-rose-400'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:border-rose-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-600 block mb-2">カラーを選択</label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c.label}
                      onClick={() => { setNewColor(c.label); setNewColorHex(c.hex); }}
                      className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full border transition-all ${
                        newColor === c.label
                          ? 'border-rose-400 bg-rose-50 text-rose-700 scale-105'
                          : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                      }`}
                    >
                      <div className="w-3 h-3 rounded-full border border-neutral-200 flex-shrink-0" style={{ backgroundColor: c.hex }} />
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAdd}
                disabled={!newName.trim() || !newColor || saving}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold text-sm py-3 rounded-2xl disabled:opacity-40 transition-all"
              >
                <Plus size={16} />
                {saving ? '保存中...' : '追加する'}
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-center">
            <div className="w-8 h-8 border-2 border-rose-300 border-t-rose-500 rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm text-neutral-400">読み込み中...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 text-center">
            <ShoppingBag size={32} className="text-neutral-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-neutral-600 mb-1">アイテムがありません</p>
            <p className="text-xs text-neutral-400">「追加」ボタンで手持ちのアイテムを登録しよう</p>
          </div>
        ) : (
          <>
            {compatible.length > 0 && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check size={11} className="text-emerald-600" />
                  </div>
                  <h3 className="font-bold text-neutral-900 text-sm">相性◎ アイテム</h3>
                  <span className="ml-auto text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">{compatible.length}件</span>
                </div>
                <div className="flex flex-col gap-2">
                  {compatible.map((item) => (
                    <ItemRow key={item.id} item={item} onDelete={handleDelete} compatible />
                  ))}
                </div>
              </div>
            )}

            {incompatible.length > 0 && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-neutral-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 bg-neutral-100 rounded-full flex items-center justify-center">
                    <X size={11} className="text-neutral-500" />
                  </div>
                  <h3 className="font-bold text-neutral-900 text-sm">要注意 アイテム</h3>
                  <span className="ml-auto text-xs text-neutral-500 font-semibold bg-neutral-100 px-2 py-0.5 rounded-full">{incompatible.length}件</span>
                </div>
                <p className="text-xs text-neutral-400 mb-3">あなたのパーソナルカラーと相性が低い色です。コーデ時は注意して。</p>
                <div className="flex flex-col gap-2">
                  {incompatible.map((item) => (
                    <ItemRow key={item.id} item={item} onDelete={handleDelete} compatible={false} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 200;
}

function ItemRow({ item, onDelete, compatible }: { item: WardrobeItem; onDelete: (id: string) => void; compatible: boolean }) {
  const catLabel = CATEGORIES.find(c => c.value === item.category)?.label ?? item.category;
  const hex = item.colorHex ?? '#E5E7EB';
  const light = isLightColor(hex);
  return (
    <div className={`flex items-center gap-3 p-3 rounded-2xl border ${compatible ? 'bg-emerald-50/50 border-emerald-100' : 'bg-neutral-50 border-neutral-100'}`}>
      <div className="flex-shrink-0 flex flex-col items-center gap-1">
        <div
          className="w-10 h-10 rounded-xl shadow-sm"
          style={{
            backgroundColor: hex,
            border: light ? '1.5px solid #E5E7EB' : 'none',
          }}
        />
        <span className="text-[9px] text-neutral-400 font-medium text-center leading-tight w-10 truncate">{item.color}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-neutral-800 truncate">{item.name}</p>
        <p className="text-xs text-neutral-400">{catLabel}</p>
      </div>
      <button
        onClick={() => onDelete(item.id)}
        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-400 hover:text-red-400 hover:border-red-200 transition-colors flex-shrink-0"
      >
        <Trash2 size={12} />
      </button>
    </div>
  );
}
