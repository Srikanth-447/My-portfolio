import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, ImagePlus, Pencil, Plus, Trash2, X } from 'lucide-react';
import { CertificateItem } from '../types/portfolio';

interface CertificationsSectionProps {
  certificates: CertificateItem[];
  isEditMode: boolean;
  onAddCertificate: (cert: Omit<CertificateItem, 'id'>) => void;
  onUpdateCertificate: (cert: CertificateItem) => void;
  onDeleteCertificate: (id: string) => void;
}

export function CertificationsSection({
  certificates,
  isEditMode,
  onAddCertificate,
  onUpdateCertificate,
  onDeleteCertificate,
}: CertificationsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);

  const openNewModal = () => {
    setEditingId(null);
    setName('');
    setOrganization('');
    setDate('');
    setImageUrl('');
    setCredentialUrl('');
    setModalOpen(true);
  };

  const openEditModal = (cert: CertificateItem) => {
    setEditingId(cert.id);
    setName(cert.name);
    setOrganization(cert.organization);
    setDate(cert.date);
    setImageUrl(cert.imageUrl);
    setCredentialUrl(cert.credentialUrl);
    setModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organization.trim()) return;

    const payload = {
      name: name.trim(),
      organization: organization.trim(),
      date: date.trim() || 'Date not specified',
      imageUrl: imageUrl.trim(),
      credentialUrl: credentialUrl.trim(),
    };

    if (editingId) {
      onUpdateCertificate({ id: editingId, ...payload });
    } else {
      onAddCertificate(payload);
    }
    setModalOpen(false);
  };

  return (
    <section id="certifications" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-400">Certifications</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Verified Credentials &amp; Courses
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Add your earned certificates with images, issuing organizations, and completion dates.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Certificate</span>
          </button>
        </div>

        {/* Empty State Placeholder (No Invented Certificates) */}
        {certificates.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-[#0C1222] p-8 sm:p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#060913] text-blue-400">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-4 text-lg font-semibold text-white">
              No Certificates Added Yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
              Your earned course and workshop certificates will appear here. Upload a certificate image along with its name, issuing organization, and date.
            </p>
            <button
              type="button"
              onClick={openNewModal}
              className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-blue-400/50"
            >
              <ImagePlus className="h-4 w-4 text-blue-400" />
              <span>Add Your First Certificate</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C1222] transition-colors hover:border-blue-500/35"
              >
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#060913] text-left"
                >
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Award className="h-8 w-8 text-blue-400" />
                      <span className="mt-2 text-xs text-slate-400">
                        Certificate Preview
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-white">
                      {cert.name}
                    </h3>
                    {isEditMode && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(cert)}
                          aria-label={`Edit ${cert.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCertificate(cert.id)}
                          aria-label={`Delete ${cert.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    <span className="text-slate-300">{cert.organization}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-600">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{cert.date}</span>
                  </p>

                  {cert.credentialUrl && (
                    <div className="mt-4 pt-3 border-t border-white/[0.08]">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Certificate Lightbox */}
        {lightboxCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setLightboxCert(null)}
          >
            <div
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0C1222]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <h3
                    id="cert-lightbox-title"
                    className="font-display text-base font-semibold text-white"
                  >
                    {lightboxCert.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {lightboxCert.organization} · {lightboxCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-[#060913] p-4">
                {lightboxCert.imageUrl ? (
                  <img
                    src={lightboxCert.imageUrl}
                    alt={lightboxCert.name}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[65vh] rounded-lg object-contain"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center text-slate-400">
                    <Award className="h-10 w-10 text-blue-400" />
                    <p className="mt-2 text-sm">No certificate image uploaded</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add / Edit Certificate Modal */}
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-form-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0C1222] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 id="cert-form-title" className="font-display text-lg font-semibold text-white">
                  {editingId ? 'Edit Certificate' : 'Add Certificate'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Certificate Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Machine Learning Specialization"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Issuing Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g., Coursera / Google"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Issue Date
                    </label>
                    <input
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g., March 2026"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Certificate Image (Upload or Paste URL)
                  </label>
                  <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://... or upload file"
                      className="flex-1 rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-400/50">
                      <span>Upload File</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Credential Verification URL (optional)
                  </label>
                  <input
                    type="url"
                    value={credentialUrl}
                    onChange={(e) => setCredentialUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  {editingId ? 'Save Changes' : 'Add Certificate'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
