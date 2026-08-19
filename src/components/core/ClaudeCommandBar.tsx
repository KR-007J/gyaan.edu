import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Search, 
  Sparkles, 
  Terminal, 
  Menu, 
  X,
  Compass
} from 'lucide-react';
import { ClaudeButton } from './ClaudeButton';
import { sound } from '../../lib/soundEngine';

export type UserViewMode = 'engineers' | 'recruiters' | 'universities';

interface ClaudeCommandBarProps {
  activeMode: UserViewMode;
  onSelectMode: (mode: UserViewMode) => void;
  onOpenSearch: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const ClaudeCommandBar: React.FC<ClaudeCommandBarProps> = ({
  activeMode,
  onSelectMode,
  onOpenSearch,
  audioEnabled,
  onToggleAudio,
  onJumpToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 claude-glass transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Treatment */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              sound.playClick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#CC785C]/15 border border-[#CC785C]/30 flex items-center justify-center font-serif text-[#CC785C] text-lg shadow-sm group-hover:scale-105 transition-transform">
              ✦
            </div>
            <div className="flex items-center gap-2">
              <span className="font-serif italic font-bold text-xl tracking-tight text-[#EDE8E2]">
                gyaan<span className="text-[#CC785C]">.edu</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#CC785C]/10 text-[#CC785C] border border-[#CC785C]/25">
                claude intelligence
              </span>
            </div>
          </a>

          {/* Minimal Mode Switcher */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-black/40 border border-white/10 text-xs font-sans">
            {[
              { id: 'engineers', label: 'For Engineers' },
              { id: 'recruiters', label: 'For Recruiters' },
              { id: 'universities', label: 'For Universities' },
            ].map((mode) => {
              const isActive = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    sound.playClick();
                    onSelectMode(mode.id as UserViewMode);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                    isActive ? 'text-[#EDE8E2] font-semibold' : 'text-[#9E978E] hover:text-[#EDE8E2]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeClaudePill"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#CC785C]/20 border border-[#CC785C]/40 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3">
          {/* Institutional Status Badge */}
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4EA37E]/10 border border-[#4EA37E]/25 text-[#4EA37E] text-[11px] font-mono font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>GTU Node #104 Active</span>
          </div>

          {/* Audio Haptic Switch */}
          <button
            onClick={() => {
              onToggleAudio();
              sound.playClick();
            }}
            title={audioEnabled ? 'Mute Web Audio Haptics' : 'Enable Web Audio Haptics'}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-[#9E978E] hover:text-white transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 text-[#4EA37E]" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Search Trigger */}
          <button
            onClick={() => {
              sound.playPaletteOpen();
              onOpenSearch();
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#CC785C]/40 text-xs font-mono text-[#9E978E] hover:text-white transition-all cursor-pointer"
          >
            <span>Search</span>
            <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-[10px] text-slate-300">⌘K</kbd>
          </button>

          {/* Primary CTA */}
          <ClaudeButton
            size="sm"
            variant="primary"
            onClick={() => onJumpToSection('cockpit-section')}
          >
            Launch Cockpit
          </ClaudeButton>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-6 border-t border-white/10 bg-[#1C1A15] space-y-2 font-sans text-xs">
          <div className="text-[#9E978E] text-[10px] uppercase font-mono font-bold px-2">Navigation Mode</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'engineers', label: 'Engineers' },
              { id: 'recruiters', label: 'Recruiters' },
              { id: 'universities', label: 'Universities' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  sound.playClick();
                  onSelectMode(m.id as UserViewMode);
                  setMobileMenuOpen(false);
                }}
                className={`p-2 rounded-xl border text-center ${
                  activeMode === m.id
                    ? 'bg-[#CC785C] text-[#14120E] font-bold border-[#CC785C]'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="pt-2 space-y-1">
            <button
              onClick={() => {
                onJumpToSection('cockpit-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              ✦ Student Mastery Cockpit
            </button>
            <button
              onClick={() => {
                onJumpToSection('shift-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              ✦ The Paradigm Shift
            </button>
            <button
              onClick={() => {
                onJumpToSection('recruiter-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              ✦ Recruiter Talent Radar
            </button>
            <button
              onClick={() => {
                onJumpToSection('topology-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              ✦ Institutional Topology
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
