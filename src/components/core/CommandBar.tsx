import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Search, 
  Sparkles, 
  Terminal, 
  Globe, 
  UserCheck, 
  Cpu, 
  Layers,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { NexusButton } from './NexusButton';
import { sound } from '../../lib/soundEngine';

export type UserViewMode = 'engineers' | 'recruiters' | 'universities';

interface CommandBarProps {
  activeMode: UserViewMode;
  onSelectMode: (mode: UserViewMode) => void;
  onOpenSearch: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({
  activeMode,
  onSelectMode,
  onOpenSearch,
  audioEnabled,
  onToggleAudio,
  onJumpToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 obsidian-glass transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & System Status */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              sound.playClick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6B35] to-amber-500 flex items-center justify-center font-display font-black text-black text-base shadow-lg shadow-[#FF6B35]/25 group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-lg tracking-tight text-white">
                NEXUS<span className="text-[#FF6B35]">.OS</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/30">
                PROD-SPEC v1.0
              </span>
            </div>
          </a>

          {/* Contextual Mode Switcher */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-black/40 border border-white/10 font-mono text-xs">
            {[
              { id: 'engineers', label: '01 // Engineers' },
              { id: 'recruiters', label: '02 // Recruiters' },
              { id: 'universities', label: '03 // Universities' },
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
                    isActive ? 'text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeModePill"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#FF6B35]/20 border border-[#FF6B35]/50 shadow"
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
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-[11px] font-mono font-semibold">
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
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 text-[#10B981]" />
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
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6B35]/40 text-xs font-mono text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
          >
            <span>Search</span>
            <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-[10px] text-slate-300">⌘K</kbd>
          </button>

          {/* Primary CTA */}
          <NexusButton
            size="sm"
            variant="primary"
            onClick={() => onJumpToSection('cockpit-section')}
          >
            Launch Cockpit
          </NexusButton>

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
        <div className="lg:hidden px-4 pt-3 pb-6 border-t border-white/10 bg-[#111116] space-y-2 font-mono text-xs">
          <div className="text-slate-500 text-[10px] uppercase font-bold px-2">Navigation Mode</div>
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
                    ? 'bg-[#FF6B35] text-black font-bold border-[#FF6B35]'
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
              🚀 Student Mastery Cockpit
            </button>
            <button
              onClick={() => {
                onJumpToSection('shift-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              ⚖️ The Paradigm Shift
            </button>
            <button
              onClick={() => {
                onJumpToSection('recruiter-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              🎯 Recruiter Talent Radar
            </button>
            <button
              onClick={() => {
                onJumpToSection('topology-section');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left p-2.5 rounded-xl text-slate-300 hover:bg-white/5"
            >
              🏛️ Institutional Topology
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
