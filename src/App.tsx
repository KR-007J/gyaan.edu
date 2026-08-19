import React, { useState } from 'react';
import { ClaudeCommandBar, UserViewMode } from './components/core/ClaudeCommandBar';
import { CommandPalette } from './components/core/CommandPalette';
import { HeroMonolith } from './components/nexus-os/HeroMonolith';
import { StudentCockpit } from './components/nexus-os/StudentCockpit';
import { ParadigmShift } from './components/nexus-os/ParadigmShift';
import { ArchitecturalPrimitives } from './components/nexus-os/ArchitecturalPrimitives';
import { RecruiterIntelligence } from './components/nexus-os/RecruiterIntelligence';
import { InstitutionalTopology } from './components/nexus-os/InstitutionalTopology';
import { DeveloperRepl } from './components/nexus-os/DeveloperRepl';
import { FooterMonolith } from './components/core/FooterMonolith';
import { sound } from './lib/soundEngine';

export const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<UserViewMode>('engineers');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const handleToggleAudio = () => {
    const next = !audioEnabled;
    sound.enabled = next;
    setAudioEnabled(next);
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTriggerAction = (actionName: string) => {
    if (actionName === 'RUN_AST_SCAN') {
      handleJumpToSection('cockpit-section');
    } else if (actionName === 'EXPORT_CERT') {
      sound.playSuccess();
      alert('Exported W3C Verifiable Credential (DID: did:gtu:ldce:comp:2025:usr_8f92a10c) signed by GTU Key.');
    }
  };

  return (
    <div className="min-h-screen bg-[#14120E] text-[#EDE8E2] flex flex-col font-sans selection:bg-[#CC785C]/30 selection:text-[#CC785C] antialiased">
      {/* 1. Claude Minimal Command Bar */}
      <ClaudeCommandBar
        activeMode={activeMode}
        onSelectMode={(mode) => {
          setActiveMode(mode);
          if (mode === 'engineers') handleJumpToSection('cockpit-section');
          if (mode === 'recruiters') handleJumpToSection('recruiter-section');
          if (mode === 'universities') handleJumpToSection('topology-section');
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        onJumpToSection={handleJumpToSection}
      />

      {/* 2. Main Narrative Flow (Claude Style) */}
      <main className="flex-1">
        {/* Scene 01: Claude Hero with Reasoning Thought Accordion & Artifacts Dock */}
        <HeroMonolith
          onExploreCockpit={() => handleJumpToSection('cockpit-section')}
          onExploreRecruiter={() => handleJumpToSection('recruiter-section')}
        />

        {/* Scene 02: Student Career Command Cockpit & In-Browser DevPod */}
        <StudentCockpit onOpenRepl={() => handleJumpToSection('repl-section')} />

        {/* Scene 03: The Paradigm Shift (Legacy ATS Black Hole vs The Claude Verified Era) */}
        <ParadigmShift />

        {/* Scene 04: The 4 Core Architectural Primitives */}
        <ArchitecturalPrimitives
          onExploreFeature={(featureId) => {
            if (featureId === 'recruiter-radar') handleJumpToSection('recruiter-section');
            else handleJumpToSection('cockpit-section');
          }}
        />

        {/* Scene 05: Recruiter Talent Radar & Candidate Intelligence */}
        <RecruiterIntelligence />

        {/* Scene 06: Institutional Academic Topology (Country → Batch) */}
        <InstitutionalTopology />

        {/* Scene 07: Developer CLI REPL Terminal (nexus-cli) */}
        <div id="repl-section">
          <DeveloperRepl />
        </div>
      </main>

      {/* 3. Monolithic Footer with Live SLA */}
      <FooterMonolith />

      {/* 4. Global Spotlight Command Palette (⌘K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onJumpTo={(sec) => {
          handleJumpToSection(sec);
          setIsSearchOpen(false);
        }}
        onTriggerAction={handleTriggerAction}
      />
    </div>
  );
};
