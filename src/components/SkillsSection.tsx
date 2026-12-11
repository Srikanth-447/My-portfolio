import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, SlidersHorizontal, Trash2, X } from 'lucide-react';
import { SkillCategory, SkillItem } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  isEditMode: boolean;
  onUpdateSkillLevel: (id: string, level: number | null) => void;
  onAddSkill: (name: string, category: SkillCategory, level: number | null) => void;
  onRemoveSkill: (id: string) => void;
}

const CATEGORIES: SkillCategory[] = [
  'Programming',
  'Web Development',
  'Database',
  'Tools',
  'AI & ML',
];

export function SkillsSection({
  skills,
  isEditMode,
  onUpdateSkillLevel,
  onAddSkill,
  onRemoveSkill,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<SkillCategory>('Programming');
  const [newLevel, setNewLevel] = useState<string>('');

  const visibleCategories =
    activeCategory === 'All'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat === activeCategory);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const parsedLevel =
      newLevel.trim() === ''
        ? null
        : Math.max(0, Math.min(100, Number(newLevel) || 0));
    onAddSkill(newName.trim(), newCategory, parsedLevel);
    setNewName('');
    setNewLevel('');
    setShowAddForm(false);
  };

  return (
    <section id="skills" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-400">Technical Skills</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Core Stack &amp; AI Capabilities
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Skill levels are intentionally unset by default. Click any skill’s level control to set your own proficiency percentage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#0C1222] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0C1222] p-1.5 w-fit"
        >
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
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

        {/* Add Skill Inline Panel */}
        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-blue-500/30 bg-[#0C1222] p-5 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-slate-300">
                Skill Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., PyTorch"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-slate-300">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as SkillCategory)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300">
                Level % (Optional)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value)}
                placeholder="Unset"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 sm:col-span-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
              >
                Add
              </button>
            </div>
          </form>
        )}

        {/* Skills Category Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/[0.08] bg-[#0C1222] p-6"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                  <h3 className="font-display text-base font-semibold text-white">
                    {category}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {categorySkills.length} {categorySkills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {categorySkills.map((skill) => {
                    const isEditingThis = editingSkillId === skill.id;
                    const scale = skill.level !== null ? Math.max(0, Math.min(1, skill.level / 100)) : 0;

                    return (
                      <div key={skill.id}>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-medium text-slate-100">{skill.name}</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingSkillId(isEditingThis ? null : skill.id)
                              }
                              aria-expanded={isEditingThis}
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-xs tabular-nums text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              {skill.level !== null ? (
                                <span className="text-blue-300">{skill.level}%</span>
                              ) : (
                                <>
                                  <SlidersHorizontal className="h-3 w-3" />
                                  <span>Set level</span>
                                </>
                              )}
                            </button>

                            {isEditMode && (
                              <button
                                type="button"
                                onClick={() => onRemoveSkill(skill.id)}
                                aria-label={`Remove ${skill.name}`}
                                className="text-slate-500 transition-colors hover:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Compositor-only Animated Progress Bar */}
                        <div
                          aria-label={
                            skill.level !== null
                              ? `${skill.name} proficiency ${skill.level} percent`
                              : `${skill.name} proficiency not set`
                          }
                          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
                        >
                          <div
                            style={{ transform: `scaleX(${scale})` }}
                            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-500 ease-out"
                          />
                        </div>

                        {/* Inline Slider Control */}
                        {isEditingThis && (
                          <div className="mt-2.5 flex items-center gap-3 rounded-lg border border-white/10 bg-[#060913] px-3 py-2">
                            <input
                              type="range"
                              min={0}
                              max={100}
                              step={5}
                              value={skill.level ?? 50}
                              onChange={(e) =>
                                onUpdateSkillLevel(skill.id, Number(e.target.value))
                              }
                              aria-label={`${skill.name} percentage`}
                              className="h-1.5 flex-1 cursor-pointer accent-blue-500"
                            />
                            <button
                              type="button"
                              onClick={() => onUpdateSkillLevel(skill.id, null)}
                              title="Clear skill level"
                              className="text-xs text-slate-400 hover:text-white"
                            >
                              Clear
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingSkillId(null)}
                              aria-label="Close level slider"
                              className="text-slate-400 hover:text-white"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
