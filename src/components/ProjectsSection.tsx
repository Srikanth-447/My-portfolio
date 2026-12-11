import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isEditMode: boolean;
  onUpsertProject: (project: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectsSection({
  projects,
  isEditMode,
  onUpsertProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [techDraft, setTechDraft] = useState('');
  const [featuresDraft, setFeaturesDraft] = useState('');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({
    'proj-resource-intelligence': true,
  });

  const openEditor = (project: ProjectItem) => {
    setEditingProject({ ...project });
    setTechDraft(project.technologies.join(', '));
    setFeaturesDraft((project.features ?? []).join('\n'));
  };

  const handleAddNew = () => {
    const blank: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: '',
      category: '',
      description: '',
      problemSolved: '',
      features: [],
      technologies: [],
      role: '',
      status: 'In Development',
      imageUrl: '',
      liveUrl: '',
      githubUrl: '',
      isPlaceholder: false,
      isFeatured: false,
    };
    openEditor(blank);
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProject({ ...editingProject, imageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;

    const parsedTech = techDraft
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedFeatures = featuresDraft
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    onUpsertProject({
      ...editingProject,
      title: editingProject.title.trim(),
      category: editingProject.category?.trim() || '',
      description: editingProject.description.trim(),
      problemSolved: editingProject.problemSolved?.trim() || '',
      features: parsedFeatures,
      technologies: parsedTech,
      role: editingProject.role?.trim() || '',
      status: editingProject.status?.trim() || '',
      liveUrl: editingProject.liveUrl.trim(),
      githubUrl: editingProject.githubUrl.trim(),
      isPlaceholder: false,
    });
    setEditingProject(null);
  };

  const toggleDetails = (id: string) => {
    setExpandedDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-400">My Projects</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Selected Engineering Builds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Explore featured builds, problem statements, and architectures, or attach your live deployment and GitHub repository links when ready.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#0C1222] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Project</span>
          </button>
        </div>

        {/* Project Bento Grid (Featured Flagship + Standard 2-Column Cards) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, idx) => {
            const hasImage = Boolean(project.imageUrl) && !failedImages[project.id];
            const isFeatured = Boolean(project.isFeatured);
            const hasExtendedDetails = Boolean(
              project.problemSolved || (project.features && project.features.length > 0)
            );
            const isDetailsOpen = Boolean(expandedDetails[project.id]);

            if (isFeatured) {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C1222] transition-colors duration-200 hover:border-blue-500/40 md:col-span-2"
                >
                  {/* Top Split: Media + Featured Summary */}
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    {/* Left Visual */}
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#060913] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0"
                    >
                      {hasImage ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1124] via-[#101A36] to-[#080D1C] p-6 text-center">
                          <Code2 className="h-8 w-8 text-blue-400" />
                          <p className="mt-3 text-sm font-medium text-slate-200">
                            {project.title}
                          </p>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/80 to-transparent"
                      />
                    </button>

                    {/* Right Featured Summary */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400">
                            <span className="text-blue-400">Featured Project</span>
                            {project.category && (
                              <>
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                                <span className="text-slate-300">{project.category}</span>
                              </>
                            )}
                            {project.status && (
                              <>
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                                <span className="text-violet-300">{project.status}</span>
                              </>
                            )}
                          </div>

                          {isEditMode && (
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditor(project)}
                                aria-label={`Edit ${project.title}`}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              {projects.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteProject(project.id)}
                                  aria-label={`Delete ${project.title}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        <h3 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                          {project.title}
                        </h3>

                        <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                          {project.description}
                        </p>

                        {project.role && (
                          <p className="mt-4 text-xs text-slate-400">
                            <span className="font-medium text-slate-300">Role:</span>{' '}
                            {project.role}
                          </p>
                        )}

                        {/* Compact Technology Stack Tags (Clean Flat Metadata) */}
                        {project.technologies.length > 0 && (
                          <div className="mt-5 flex flex-wrap items-center gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={`${project.id}-${tech}`}
                                className="rounded-md bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Featured Action Buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>View Project</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPreviewProject(project)}
                            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>View Project</span>
                          </button>
                        )}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>View GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openEditor(project)}
                            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <FolderGit2 className="h-3.5 w-3.5 text-violet-400" />
                            <span>View GitHub · Add Repo</span>
                          </button>
                        )}

                        {hasExtendedDetails && (
                          <button
                            type="button"
                            onClick={() => toggleDetails(project.id)}
                            aria-expanded={isDetailsOpen}
                            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <span>Project Details</span>
                            {isDetailsOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Full Project Details Section */}
                  {hasExtendedDetails && isDetailsOpen && (
                    <div className="border-t border-white/[0.08] bg-[#090E1B] px-6 py-6 sm:px-8">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                        <h4 className="font-display text-base font-semibold text-white">
                          Project Details
                        </h4>
                        <button
                          type="button"
                          onClick={() => openEditor(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit Project Details</span>
                        </button>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
                        {/* Problem Solved + Metadata */}
                        <div className="space-y-5 lg:col-span-5">
                          {project.problemSolved && (
                            <div>
                              <p className="text-xs font-medium text-blue-400">
                                Problem Solved
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                                {project.problemSolved}
                              </p>
                            </div>
                          )}

                          <div className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                            {project.category && (
                              <div>
                                <p className="text-xs text-slate-400">Project Category</p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  {project.category}
                                </p>
                              </div>
                            )}
                            {project.status && (
                              <div>
                                <p className="text-xs text-slate-400">Project Status</p>
                                <p className="mt-1 text-sm font-medium text-violet-300">
                                  {project.status}
                                </p>
                              </div>
                            )}
                            {project.role && (
                              <div className="sm:col-span-2">
                                <p className="text-xs text-slate-400">My Role</p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  {project.role}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Key Features List */}
                        {project.features && project.features.length > 0 && (
                          <div className="lg:col-span-7">
                            <p className="text-xs font-medium text-blue-400">
                              Key Features
                            </p>
                            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {project.features.map((feature, fIdx) => (
                                <li
                                  key={`${project.id}-feat-${fIdx}`}
                                  className="flex items-start gap-2.5 text-sm text-slate-200"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#0C1222] transition-colors duration-200 ${
                  project.isPlaceholder
                    ? 'border-dashed border-white/15 hover:border-blue-400/40'
                    : 'border-white/[0.08] hover:border-blue-500/40'
                }`}
              >
                {/* 4:3 Media Container */}
                <button
                  type="button"
                  onClick={() => setPreviewProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#060913] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  {hasImage ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1124] via-[#101A36] to-[#080D1C] p-6 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#060913] text-blue-400">
                        {project.isPlaceholder ? (
                          <Layers className="h-6 w-6" />
                        ) : (
                          <Code2 className="h-6 w-6" />
                        )}
                      </div>
                      <p className="mt-3 text-sm font-medium text-slate-200">
                        {project.isPlaceholder ? 'Future Project Slot' : project.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {project.isPlaceholder
                          ? 'Click Edit to customize this slot'
                          : 'Add a screenshot in Edit mode'}
                      </p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060913]/80 to-transparent"
                  />
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {project.isPlaceholder && (
                        <p className="text-xs font-medium text-violet-400">
                          Upcoming Project Placeholder
                        </p>
                      )}
                      {project.category && !project.isPlaceholder && (
                        <p className="text-xs font-medium text-blue-400">
                          {project.category}
                        </p>
                      )}
                      <h3 className="font-display mt-0.5 text-xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>

                    {(isEditMode || project.isPlaceholder) && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditor(project)}
                          aria-label={`Edit ${project.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {projects.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteProject(project.id)}
                            aria-label={`Delete ${project.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#060913] text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Unboxed Typographic Tech Stack Metadata */}
                  {project.technologies.length > 0 && (
                    <p className="mt-4 text-xs font-medium text-slate-400">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={`${project.id}-${tech}`}>
                          <span className="text-slate-300">{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  )}

                  {/* Project Actions: Live Demo & GitHub */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditor(project)}
                        className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-blue-400" />
                        <span>Live Demo · Add URL</span>
                      </button>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditor(project)}
                        className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center gap-2 rounded-lg border border-white/15 bg-[#060913] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-violet-400" />
                        <span>GitHub · Add Repo</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Lightbox Project Detail Modal */}
        {previewProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setPreviewProject(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C1222]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0C1222] px-6 py-4">
                <div>
                  {previewProject.category && (
                    <p className="text-xs font-medium text-blue-400">
                      {previewProject.category}
                      {previewProject.status ? ` · ${previewProject.status}` : ''}
                    </p>
                  )}
                  <h3
                    id="proj-preview-title"
                    className="font-display text-lg font-semibold text-white"
                  >
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close project preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {previewProject.imageUrl && !failedImages[previewProject.id] && (
                <div className="aspect-[16/9] w-full bg-[#060913]">
                  <img
                    src={previewProject.imageUrl}
                    alt={previewProject.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-5 p-6">
                <div>
                  <p className="text-xs font-medium text-slate-400">Project Overview</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {previewProject.description}
                  </p>
                </div>

                {previewProject.problemSolved && (
                  <div className="border-t border-white/[0.08] pt-4">
                    <p className="text-xs font-medium text-blue-400">Problem Solved</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {previewProject.problemSolved}
                    </p>
                  </div>
                )}

                {previewProject.features && previewProject.features.length > 0 && (
                  <div className="border-t border-white/[0.08] pt-4">
                    <p className="text-xs font-medium text-blue-400">Key Features</p>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {previewProject.features.map((feat, fIdx) => (
                        <li
                          key={`modal-feat-${fIdx}`}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {previewProject.role && (
                  <p className="text-xs text-slate-400">
                    <span className="font-medium text-slate-300">My Role:</span>{' '}
                    {previewProject.role}
                  </p>
                )}

                {previewProject.technologies.length > 0 && (
                  <p className="text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Technology Stack:</span>{' '}
                    {previewProject.technologies.join(' · ')}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {previewProject.liveUrl && (
                      <a
                        href={previewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                    {previewProject.githubUrl && (
                      <a
                        href={previewProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View GitHub</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const target = previewProject;
                      setPreviewProject(null);
                      openEditor(target);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit Project</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Project Editor Modal */}
        {editingProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-edit-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <form
              onSubmit={handleSave}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C1222] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 id="proj-edit-title" className="font-display text-lg font-semibold text-white">
                  Edit Project Details
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  aria-label="Close modal"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    placeholder="Project title"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Category
                    </label>
                    <input
                      type="text"
                      value={editingProject.category ?? ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, category: e.target.value })
                      }
                      placeholder="AI-Based Web Application"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      My Role
                    </label>
                    <input
                      type="text"
                      value={editingProject.role ?? ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, role: e.target.value })
                      }
                      placeholder="Student Developer"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Project Status
                    </label>
                    <input
                      type="text"
                      value={editingProject.status ?? ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, status: e.target.value })
                      }
                      placeholder="In Development"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProject.description}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe what the project does and its impact"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Problem Solved (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={editingProject.problemSolved ?? ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        problemSolved: e.target.value,
                      })
                    }
                    placeholder="Describe the core challenge this project solves"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={featuresDraft}
                    onChange={(e) => setFeaturesDraft(e.target.value)}
                    placeholder={'Smart classroom search\nOnline room booking requests'}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Technologies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={techDraft}
                    onChange={(e) => setTechDraft(e.target.value)}
                    placeholder="React, TypeScript, Tailwind CSS, Firebase"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Live Project URL (optional)
                    </label>
                    <input
                      type="url"
                      value={editingProject.liveUrl}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, liveUrl: e.target.value })
                      }
                      placeholder="https://..."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      GitHub Repository URL (optional)
                    </label>
                    <input
                      type="url"
                      value={editingProject.githubUrl}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          githubUrl: e.target.value,
                        })
                      }
                      placeholder="https://github.com/..."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Project Image URL or Upload
                  </label>
                  <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={editingProject.imageUrl}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, imageUrl: e.target.value })
                      }
                      placeholder="/src/assets/images/... or https://..."
                      className="flex-1 rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#060913] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-400/50">
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFile}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 pt-1 text-xs font-medium text-slate-300">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProject.isFeatured)}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        isFeatured: e.target.checked,
                      })
                    }
                    className="h-4 w-4 rounded border-white/20 bg-[#060913] accent-blue-500"
                  />
                  <span>Display as full-width featured project card</span>
                </label>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
