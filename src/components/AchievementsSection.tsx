import { useState } from 'react';
import { motion } from 'motion/react';
import { Pencil, Plus, Trash2, Trophy, X } from 'lucide-react';
import { AchievementCategory, AchievementItem } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  isEditMode: boolean;
  onUpsertAchievement: (item: AchievementItem) => void;
  onDeleteAchievement: (id: string) => void;
}

const CATEGORIES: AchievementCategory[] = [
  'Academic Achievements',
  'Coding Competitions',
  'Workshops',
  'Technical Activities',
];

export function AchievementsSection({
  achievements,
  isEditMode,
  onUpsertAchievement,
  onDeleteAchievement,
}: AchievementsSectionProps) {
  const [filter, setFilter] = useState<'All' | AchievementCategory>('All');
  const [editingItem, setEditingItem] = useState<AchievementItem | null>(null);

  const filtered =
    filter === 'All'
      ? achievements
      : achievements.filter((item) => item.category === filter);

  const handleNew = () => {
    setEditingItem({
      id: `ach-${Date.now()}`,
      category: filter === 'All' ? 'Academic Achievements' : filter,
      title: '',
      description: '',
      date: '',
      isPlaceholder: false,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title.trim()) return;
    onUpsertAchievement({
      ...editingItem,
      title: editingItem.title.trim(),
      description: editingItem.description.trim(),
      date: editingItem.date.trim() || 'Date',
      isPlaceholder: false,
    });
    setEditingItem(null);
  };

  return (
    <section id="achievements" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-400">Achievements</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Milestones, Competitions &amp; Workshops
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Editable template slots for academic honors, coding competitions, workshops, and technical activities.
            </p>
          </div>

          <button
            type="button"
            onClick={handleNew}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#0C1222] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Achievement</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0C1222] p-1.5 w-fit"
        >
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Achievement Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`rounded-xl border bg-[#0C1222] p-6 transition-colors ${
                item.isPlaceholder
                  ? 'border-dashed border-white/15 hover:border-blue-400/40'
                  : 'border-white/[0.08] hover:border-blue-500/35'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-blue-400">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.date}</span>
                    {item.isPlaceholder && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-violet-400">Editable Placeholder</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {(isEditMode || item.isPlaceholder) && (
                    <button
                      type="button"
                      onClick={() => setEditingItem(item)}
                      aria-label={`Edit ${item.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={() => onDeleteAchievement(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>

              {item.isPlaceholder && (
                <button
                  type="button"
                  onClick={() => setEditingItem(item)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                >
                  <Trophy className="h-3.5 w-3.5" />
                  <span>Replace with your achievement</span>
                </button>
              )}
            </motion.article>
          ))}
        </div>

        {/* Achievement Editor Modal */}
        {editingItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ach-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <form
              onSubmit={handleSave}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0C1222] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 id="ach-modal-title" className="font-display text-lg font-semibold text-white">
                  Edit Achievement
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  aria-label="Close modal"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Category
                    </label>
                    <select
                      value={editingItem.category}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          category: e.target.value as AchievementCategory,
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Date / Year
                    </label>
                    <input
                      type="text"
                      value={editingItem.date}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, date: e.target.value })
                      }
                      placeholder="e.g., October 2026"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, title: e.target.value })
                    }
                    placeholder="Achievement or event name"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.description}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, description: e.target.value })
                    }
                    placeholder="Summarize your achievement, role, or outcome"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
