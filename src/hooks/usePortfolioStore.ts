import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import {
  AchievementItem,
  CertificateItem,
  ContactSubmission,
  EducationItem,
  PortfolioData,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../types/portfolio';

const STORAGE_KEY = 'aiml_portfolio_data_v1';
const MESSAGES_KEY = 'aiml_portfolio_messages_v1';

function mergeFeaturedProject(projects: ProjectItem[]): ProjectItem[] {
  const featuredDefault = DEFAULT_PORTFOLIO_DATA.projects[0];
  const existingIdx = projects.findIndex((p) => p.id === featuredDefault.id);
  if (existingIdx === -1) {
    return [featuredDefault, ...projects];
  }
  const existing = projects[existingIdx];
  if (existing.features && existing.features.length > 0 && existing.problemSolved) {
    return projects;
  }
  const upgraded: ProjectItem = {
    ...featuredDefault,
    ...existing,
    isFeatured: true,
    category: existing.category || featuredDefault.category,
    description: featuredDefault.description,
    problemSolved: existing.problemSolved || featuredDefault.problemSolved,
    features:
      existing.features && existing.features.length > 0
        ? existing.features
        : featuredDefault.features,
    technologies: featuredDefault.technologies,
    role: existing.role || featuredDefault.role,
    status: existing.status || featuredDefault.status,
  };
  const rest = projects.filter((p) => p.id !== featuredDefault.id);
  return [upgraded, ...rest];
}

function loadStoredPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile ?? {}) },
      about: {
        ...DEFAULT_PORTFOLIO_DATA.about,
        ...(parsed.about ?? {}),
        blocks: parsed.about?.blocks ?? DEFAULT_PORTFOLIO_DATA.about.blocks,
      },
      education: Array.isArray(parsed.education)
        ? parsed.education
        : DEFAULT_PORTFOLIO_DATA.education,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
      projects: Array.isArray(parsed.projects)
        ? mergeFeaturedProject(parsed.projects)
        : DEFAULT_PORTFOLIO_DATA.projects,
      certificates: Array.isArray(parsed.certificates)
        ? parsed.certificates
        : DEFAULT_PORTFOLIO_DATA.certificates,
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : DEFAULT_PORTFOLIO_DATA.achievements,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function loadStoredMessages(): ContactSubmission[] {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(loadStoredPortfolio);
  const [messages, setMessages] = useState<ContactSubmission[]>(loadStoredMessages);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [messages]);

  const updateProfile = useCallback(
    (patch: Partial<PortfolioData['profile']>) => {
      setData((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    []
  );

  const updateAbout = useCallback(
    (patch: Partial<PortfolioData['about']>) => {
      setData((prev) => ({
        ...prev,
        about: { ...prev.about, ...patch },
      }));
    },
    []
  );

  const updateAboutBlock = useCallback(
    (id: string, patch: { label?: string; title?: string; content?: string }) => {
      setData((prev) => ({
        ...prev,
        about: {
          ...prev.about,
          blocks: prev.about.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)),
        },
      }));
    },
    []
  );

  const upsertEducation = useCallback((item: EducationItem) => {
    setData((prev) => {
      const exists = prev.education.some((e) => e.id === item.id);
      return {
        ...prev,
        education: exists
          ? prev.education.map((e) => (e.id === item.id ? item : e))
          : [...prev.education, item],
      };
    });
  }, []);

  const deleteEducation = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const updateSkillLevel = useCallback((id: string, level: number | null) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, level } : s)),
    }));
  }, []);

  const addSkill = useCallback(
    (name: string, category: SkillCategory, level: number | null) => {
      const newSkill: SkillItem = {
        id: `sk-${Date.now()}`,
        name: name.trim(),
        category,
        level,
      };
      setData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill],
      }));
    },
    []
  );

  const removeSkill = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const upsertProject = useCallback((project: ProjectItem) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      return {
        ...prev,
        projects: exists
          ? prev.projects.map((p) => (p.id === project.id ? project : p))
          : [...prev.projects, project],
      };
    });
  }, []);

  const deleteProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const addCertificate = useCallback((cert: Omit<CertificateItem, 'id'>) => {
    const newCert: CertificateItem = {
      ...cert,
      id: `cert-${Date.now()}`,
    };
    setData((prev) => ({
      ...prev,
      certificates: [newCert, ...prev.certificates],
    }));
  }, []);

  const updateCertificate = useCallback((cert: CertificateItem) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) => (c.id === cert.id ? cert : c)),
    }));
  }, []);

  const deleteCertificate = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.id !== id),
    }));
  }, []);

  const upsertAchievement = useCallback((item: AchievementItem) => {
    setData((prev) => {
      const exists = prev.achievements.some((a) => a.id === item.id);
      return {
        ...prev,
        achievements: exists
          ? prev.achievements.map((a) => (a.id === item.id ? item : a))
          : [item, ...prev.achievements],
      };
    });
  }, []);

  const deleteAchievement = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  }, []);

  const addContactSubmission = useCallback(
    (entry: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
      const record: ContactSubmission = {
        ...entry,
        id: `msg-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      };
      setMessages((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const resetToDefaults = useCallback(() => {
    setData(DEFAULT_PORTFOLIO_DATA);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const importPortfolioJson = useCallback((jsonString: string) => {
    const parsed = JSON.parse(jsonString) as Partial<PortfolioData>;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
      throw new Error('Invalid portfolio JSON file.');
    }
    setData({
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...parsed.profile },
      about: {
        ...DEFAULT_PORTFOLIO_DATA.about,
        ...(parsed.about ?? {}),
        blocks: parsed.about?.blocks ?? DEFAULT_PORTFOLIO_DATA.about.blocks,
      },
      education: Array.isArray(parsed.education)
        ? parsed.education
        : DEFAULT_PORTFOLIO_DATA.education,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_PORTFOLIO_DATA.projects,
      certificates: Array.isArray(parsed.certificates)
        ? parsed.certificates
        : DEFAULT_PORTFOLIO_DATA.certificates,
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : DEFAULT_PORTFOLIO_DATA.achievements,
    });
  }, []);

  return {
    data,
    messages,
    isEditMode,
    setIsEditMode,
    updateProfile,
    updateAbout,
    updateAboutBlock,
    upsertEducation,
    deleteEducation,
    updateSkillLevel,
    addSkill,
    removeSkill,
    upsertProject,
    deleteProject,
    addCertificate,
    updateCertificate,
    deleteCertificate,
    upsertAchievement,
    deleteAchievement,
    addContactSubmission,
    clearMessages,
    resetToDefaults,
    importPortfolioJson,
  };
}
