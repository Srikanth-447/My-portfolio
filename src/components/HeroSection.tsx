import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail, SlidersHorizontal, User } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
  primaryEducation?: PortfolioData['education'][0];
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onOpenEditor: (tab?: 'profile' | 'about' | 'education' | 'deploy') => void;
}

export function HeroSection({
  profile,
  primaryEducation,
  isEditMode,
  onToggleEditMode,
  onOpenEditor,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20">
      {/* Subtle architectural radial gradient glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-blue-600/15 via-violet-600/10 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-blue-400">
              <span>{profile.title}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-300">{profile.subtitle}</span>
            </div>

            <h1 className="font-display mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {profile.fullName}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center justify-center rounded-lg border border-white/15 bg-[#0C1222] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-blue-400/50 hover:bg-[#131C33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Contact Me
              </button>
            </div>

            {/* Social Media Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
              <span className="text-xs font-medium text-slate-400">Connect</span>
              <div className="flex items-center gap-3">
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenEditor('profile')}
                    aria-label="Add GitHub profile link"
                    title="Click to add your GitHub URL"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-white/15 bg-[#0C1222] px-3 text-xs font-medium text-slate-400 transition-colors hover:border-blue-400/50 hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </button>
                )}

                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenEditor('profile')}
                    aria-label="Add LinkedIn profile link"
                    title="Click to add your LinkedIn URL"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-white/15 bg-[#0C1222] px-3 text-xs font-medium text-slate-400 transition-colors hover:border-blue-400/50 hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </button>
                )}

                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Email ${profile.email}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenEditor('profile')}
                    aria-label="Add Email address"
                    title="Click to add your Email address"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-white/15 bg-[#0C1222] px-3 text-xs font-medium text-slate-400 transition-colors hover:border-blue-400/50 hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Matching-height Profile Photo Container */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative h-full min-h-[320px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C1222]">
              {!imgError && profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={`${profile.fullName} profile portrait`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0C1222] via-[#131C33] to-[#0B1020] p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-[#060913] text-blue-400">
                    <User className="h-9 w-9" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-200">
                    Profile Photo Placeholder
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Upload your photo in Customize Details
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible photo caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060913]/90 via-[#060913]/45 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {profile.fullName}
                  </p>
                  <p className="truncate text-xs text-slate-300">
                    {primaryEducation?.institution || 'REVA University'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEditor('profile')}
                  className="shrink-0 whitespace-nowrap rounded-lg border border-white/15 bg-[#060913]/85 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Change Photo
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Overview & Customize Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0C1222] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Degree Program</p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {primaryEducation?.degree || 'B.Tech in Artificial Intelligence and Machine Learning'}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {primaryEducation?.institution || 'REVA University'}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Academic Batch</p>
            <p className="font-mono mt-1.5 text-sm font-semibold tabular-nums text-white">
              {primaryEducation?.batch || '2025–2029'}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 p-5 sm:border-t lg:border-t-0 border-white/[0.08]">
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-400">Customize</p>
              <p className="mt-1 truncate text-xs text-slate-300">
                {isEditMode ? 'Inline editing active' : 'Edit name, links & data'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onToggleEditMode}
                aria-pressed={isEditMode}
                className={`inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isEditMode
                    ? 'border-blue-500 bg-blue-600/20 text-blue-300'
                    : 'border-white/15 bg-[#060913] text-slate-200 hover:border-blue-400/50 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{isEditMode ? 'Done' : 'Inline Edit'}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenEditor('profile')}
                className="inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
