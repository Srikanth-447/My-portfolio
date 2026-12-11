import { Github, Linkedin, Mail } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface FooterProps {
  profile: PortfolioData['profile'];
  onOpenEditor: () => void;
}

export function Footer({ profile, onOpenEditor }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#060913] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            Designed &amp; Developed with Passion
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {year} {profile.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {profile.githubUrl ? (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenEditor}
              aria-label="Configure GitHub URL"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#0C1222] text-slate-400 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </button>
          )}

          {profile.linkedinUrl ? (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenEditor}
              aria-label="Configure LinkedIn URL"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#0C1222] text-slate-400 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </button>
          )}

          {profile.email ? (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C1222] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenEditor}
              aria-label="Configure Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#0C1222] text-slate-400 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
