import { useState } from 'react';
import {
  Check,
  Download,
  RotateCcw,
  Terminal,
  Upload,
  X,
} from 'lucide-react';
import { ContactSubmission, PortfolioData } from '../types/portfolio';

export type EditorTab = 'profile' | 'about' | 'deploy';

interface PortfolioEditorModalProps {
  open: boolean;
  initialTab?: EditorTab;
  data: PortfolioData;
  messages: ContactSubmission[];
  onClose: () => void;
  onUpdateProfile: (patch: Partial<PortfolioData['profile']>) => void;
  onUpdateAbout: (patch: Partial<PortfolioData['about']>) => void;
  onUpdateAboutBlock: (
    id: string,
    patch: { label?: string; title?: string; content?: string }
  ) => void;
  onImportJson: (jsonString: string) => void;
  onResetDefaults: () => void;
  onClearMessages: () => void;
}

export function PortfolioEditorModal({
  open,
  initialTab = 'profile',
  data,
  messages,
  onClose,
  onUpdateProfile,
  onUpdateAbout,
  onUpdateAboutBlock,
  onImportJson,
  onResetDefaults,
  onClearMessages,
}: PortfolioEditorModalProps) {
  const [tab, setTab] = useState<EditorTab>(initialTab);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState(false);

  if (!open) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProfile({ photoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    setImportSuccess(false);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        if (typeof reader.result === 'string') {
          onImportJson(reader.result);
          setImportSuccess(true);
        }
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0C1222]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 id="editor-modal-title" className="font-display text-lg font-semibold text-white">
              Customize Portfolio
            </h2>
            <p className="text-xs text-slate-400">
              All changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#060913]/60 px-6 py-3">
          {(
            [
              { id: 'profile', label: 'Profile & Links' },
              { id: 'about', label: 'About Me' },
              { id: 'deploy', label: 'Backup & Deploy' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === item.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                  : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={data.profile.fullName}
                    onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    type="text"
                    value={data.profile.title}
                    onChange={(e) => onUpdateProfile({ title: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={data.profile.subtitle}
                  onChange={(e) => onUpdateProfile({ subtitle: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Short Introduction
                </label>
                <textarea
                  rows={3}
                  value={data.profile.intro}
                  onChange={(e) => onUpdateProfile({ intro: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Profile Photo (Upload or URL)
                </label>
                <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={data.profile.photoUrl}
                    onChange={(e) => onUpdateProfile({ photoUrl: e.target.value })}
                    placeholder="https://... or upload an image"
                    className="flex-1 rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-medium text-slate-200 hover:border-blue-400/50">
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={data.profile.email}
                    onChange={(e) => onUpdateProfile({ email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={data.profile.githubUrl}
                    onChange={(e) => onUpdateProfile({ githubUrl: e.target.value })}
                    placeholder="https://github.com/username"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={data.profile.linkedinUrl}
                    onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={data.about.headline}
                  onChange={(e) => onUpdateAbout({ headline: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Summary Paragraph
                </label>
                <textarea
                  rows={2}
                  value={data.about.summary}
                  onChange={(e) => onUpdateAbout({ summary: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-4 border-t border-white/10 pt-4">
                {data.about.blocks.map((block) => (
                  <div
                    key={block.id}
                    className="rounded-xl border border-white/10 bg-[#060913] p-4 space-y-3"
                  >
                    <p className="font-mono text-xs text-blue-400">{block.label}</p>
                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) =>
                        onUpdateAboutBlock(block.id, { title: e.target.value })
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#0C1222] px-3 py-2 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={block.content}
                      onChange={(e) =>
                        onUpdateAboutBlock(block.id, { content: e.target.value })
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#0C1222] px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'deploy' && (
            <div className="space-y-6">
              {/* Export / Import */}
              <div className="rounded-xl border border-white/10 bg-[#060913] p-5">
                <h3 className="font-display text-sm font-semibold text-white">
                  Export &amp; Import Portfolio Data
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Download your customized portfolio as JSON to back it up or commit into source control (`src/data/defaultPortfolio.ts`).
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export JSON</span>
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#0C1222] px-4 py-2 text-xs font-medium text-slate-200 hover:border-blue-400/50">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportFile}
                      className="sr-only"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={onResetDefaults}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                </div>

                {importSuccess && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    <span>Portfolio configuration imported successfully.</span>
                  </p>
                )}
                {importError && (
                  <p className="mt-3 text-xs text-rose-400">{importError}</p>
                )}
              </div>

              {/* Submitted Contact Messages Inbox */}
              <div className="rounded-xl border border-white/10 bg-[#060913] p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Saved Contact Submissions ({messages.length})
                  </h3>
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearMessages}
                      className="text-xs text-slate-400 hover:text-rose-400"
                    >
                      Clear Inbox
                    </button>
                  )}
                </div>
                {messages.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-400">
                    Messages submitted via the contact form are recorded here in your browser for testing and review.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2.5 max-h-40 overflow-y-auto">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="rounded-lg border border-white/[0.08] bg-[#0C1222] p-3 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 text-slate-300">
                          <span className="font-semibold text-white">{msg.name}</span>
                          <span className="text-slate-400">{msg.email}</span>
                        </div>
                        <p className="mt-1 font-medium text-blue-300">{msg.subject}</p>
                        <p className="mt-1 text-slate-300">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Run & Deploy Instructions */}
              <div className="rounded-xl border border-white/10 bg-[#060913] p-5">
                <div className="flex items-center gap-2 text-white">
                  <Terminal className="h-4 w-4 text-blue-400" />
                  <h3 className="font-display text-sm font-semibold">
                    Run Locally &amp; Deploy Guide
                  </h3>
                </div>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-300">
                  <li>
                    Install dependencies: <code className="font-mono text-blue-300">npm install</code>
                  </li>
                  <li>
                    Start local dev server: <code className="font-mono text-blue-300">npm run dev</code>
                  </li>
                  <li>
                    Create production build: <code className="font-mono text-blue-300">npm run build</code> (outputs static bundle to <code className="font-mono text-blue-300">dist/</code>)
                  </li>
                  <li>
                    Deploy the <code className="font-mono text-blue-300">dist/</code> folder to Vercel, Netlify, GitHub Pages, or Firebase Hosting (<code className="font-mono text-blue-300">firebase deploy</code>).
                  </li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/10 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
