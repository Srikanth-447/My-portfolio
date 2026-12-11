import { motion } from 'motion/react';
import { Pencil } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  about: PortfolioData['about'];
  isEditMode: boolean;
  onOpenEditor: () => void;
}

export function AboutSection({ about, isEditMode, onOpenEditor }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-blue-400">About Me</p>
              {isEditMode && (
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-500/20"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit About</span>
                </button>
              )}
            </div>

            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              {about.headline}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {about.summary}
            </p>
          </motion.div>

          {/* Right 2x2 Narrative Pillars */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {about.blocks.map((block, idx) => (
              <motion.article
                key={block.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/[0.08] bg-[#0C1222] p-6 transition-colors duration-200 hover:border-blue-500/30"
              >
                <p className="font-mono text-xs font-medium text-blue-400">
                  {block.label}
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-white">
                  {block.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {block.content}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
