/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  EditorTab,
  PortfolioEditorModal,
} from './components/PortfolioEditorModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { usePortfolioStore } from './hooks/usePortfolioStore';

export default function App() {
  const {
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
  } = usePortfolioStore();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');

  const openEditor = (tab: EditorTab = 'profile') => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar brandName={data.profile.fullName} />

      <main>
        <HeroSection
          profile={data.profile}
          primaryEducation={data.education[0]}
          isEditMode={isEditMode}
          onToggleEditMode={() => setIsEditMode((prev) => !prev)}
          onOpenEditor={(tab) => openEditor(tab === 'profile' ? 'profile' : 'deploy')}
        />

        <AboutSection
          about={data.about}
          isEditMode={isEditMode}
          onOpenEditor={() => openEditor('about')}
        />

        <EducationSection
          education={data.education}
          isEditMode={isEditMode}
          onUpsertEducation={upsertEducation}
          onDeleteEducation={deleteEducation}
        />

        <SkillsSection
          skills={data.skills}
          isEditMode={isEditMode}
          onUpdateSkillLevel={updateSkillLevel}
          onAddSkill={addSkill}
          onRemoveSkill={removeSkill}
        />

        <ProjectsSection
          projects={data.projects}
          isEditMode={isEditMode}
          onUpsertProject={upsertProject}
          onDeleteProject={deleteProject}
        />

        <CertificationsSection
          certificates={data.certificates}
          isEditMode={isEditMode}
          onAddCertificate={addCertificate}
          onUpdateCertificate={updateCertificate}
          onDeleteCertificate={deleteCertificate}
        />

        <AchievementsSection
          achievements={data.achievements}
          isEditMode={isEditMode}
          onUpsertAchievement={upsertAchievement}
          onDeleteAchievement={deleteAchievement}
        />

        <ContactSection
          profile={data.profile}
          onOpenEditor={() => openEditor('profile')}
          onSubmitMessage={addContactSubmission}
        />
      </main>

      <Footer
        profile={data.profile}
        onOpenEditor={() => openEditor('profile')}
      />

      <PortfolioEditorModal
        key={`${editorOpen}-${editorTab}`}
        open={editorOpen}
        initialTab={editorTab}
        data={data}
        messages={messages}
        onClose={() => setEditorOpen(false)}
        onUpdateProfile={updateProfile}
        onUpdateAbout={updateAbout}
        onUpdateAboutBlock={updateAboutBlock}
        onImportJson={importPortfolioJson}
        onResetDefaults={resetToDefaults}
        onClearMessages={clearMessages}
      />
    </div>
  );
}
