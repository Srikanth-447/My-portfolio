import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react';
import { EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
  isEditMode: boolean;
  onUpsertEducation: (item: EducationItem) => void;
  onDeleteEducation: (id: string) => void;
}

export function EducationSection({
  education,
  isEditMode,
  onUpsertEducation,
  onDeleteEducation,
}: EducationSectionProps) {
  const [editingItem, setEditingItem] = useState<EducationItem | null>(null);

  const handleStartNew = () => {
    setEditingItem({
      id: `edu-${Date.now()}`,
      degree: '',
      institution: '',
      batch: '',
      details: '',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.degree.trim() || !editingItem.institution.trim()) {
      return;
    }
    onUpsertEducation({
      ...editingItem,
      degree: editingItem.degree.trim(),
      institution: editingItem.institution.trim(),
      batch: editingItem.batch.trim() || 'Year–Year',
      details: editingItem.details.trim(),
    });
    setEditingItem(null);
  };

  return (
    <section id="education" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-400">Education</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Academic Timeline
            </h2>
          </div>

          <button
            type="button"
            onClick={handleStartNew}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#0C1222] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Education</span>
          </button>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-10 pl-8 sm:pl-10">
          {/* Hairline Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/40 to-transparent sm:left-4"
          />

          <div className="space-y-6">
            {education.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-xl border border-white/[0.08] bg-[#0C1222] p-6 transition-colors duration-200 hover:border-blue-500/30"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-blue-400 bg-[#060913] sm:-left-[29px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span className="font-mono font-medium tabular-nums text-blue-400">
                        {item.batch}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5 text-slate-300">
                        <GraduationCap className="h-3.5 w-3.5 text-violet-400" />
                        <span>{item.institution}</span>
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-lg font-semibold text-white sm:text-xl">
                      {item.degree}
                    </h3>

                    {item.details && (
                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-300">
                        {item.details}
                      </p>
                    )}
                  </div>

                  {isEditMode && (
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingItem(item)}
                        aria-label={`Edit ${item.degree}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      {education.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteEducation(item.id)}
                          aria-label={`Delete ${item.degree}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Inline Education Editor Modal */}
        {editingItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edu-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <form
              onSubmit={handleSave}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0C1222] p-6"
            >
              <h3 id="edu-modal-title" className="font-display text-lg font-semibold text-white">
                Education Details
              </h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Degree / Program
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.degree}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, degree: e.target.value })
                    }
                    placeholder="e.g., B.Tech in Artificial Intelligence and Machine Learning"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      University / Institution
                    </label>
                    <input
                      type="text"
                      required
                      value={editingItem.institution}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, institution: e.target.value })
                      }
                      placeholder="e.g., REVA University"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Academic Batch
                    </label>
                    <input
                      type="text"
                      value={editingItem.batch}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, batch: e.target.value })
                      }
                      placeholder="e.g., 2025–2029"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Description / Coursework Focus
                  </label>
                  <textarea
                    rows={3}
                    value={editingItem.details}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, details: e.target.value })
                    }
                    placeholder="Brief description of focus areas or coursework"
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
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  Save Education
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
