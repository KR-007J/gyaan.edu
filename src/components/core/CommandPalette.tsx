import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Terminal, Code2, Trophy, UserCheck, X, ArrowRight, Zap } from 'lucide-react';
import { sound } from '../../lib/soundEngine';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpTo: (sectionId: string) => void;
  onTriggerAction: (actionName: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onJumpTo,
  onTriggerAction,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        sound.playPaletteOpen();
        if (isOpen) onClose();
        else onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items = [
    { id: 'jump-cockpit', title: 'Open Student Mastery Cockpit & DevPod', category: 'Navigation', icon: <Terminal className="w-4 h-4 text-[#FF6B35]" />, action: () => onJumpTo('cockpit-section') },
    { id: 'jump-shift', title: 'Inspect The Paradigm Shift (Legacy vs Verified)', category: 'Navigation', icon: <Code2 className="w-4 h-4 text-[#10B981]" />, action: () => onJumpTo('shift-section') },
    { id: 'jump-recruiter', title: 'Launch Recruiter Talent Discovery Radar', category: 'Navigation', icon: <UserCheck className="w-4 h-4 text-[#06B6D4]" />, action: () => onJumpTo('recruiter-section') },
    { id: 'jump-topology', title: 'Inspect Institutional Academic Topology (GTU LDCE)', category: 'Navigation', icon: <Trophy className="w-4 h-4 text-[#8B5CF6]" />, action: () => onJumpTo('topology-section') },
    { id: 'act-ast-scan', title: 'Execute Live AST Branch Audit on Active Codebase', category: 'Actions', icon: <Zap className="w-4 h-4 text-amber-400" />, action: () => onTriggerAction('RUN_AST_SCAN') },
    { id: 'act-export-did', title: 'Export W3C DID Credential (Ed25519 Signed)', category: 'Actions', icon: <Sparkles className="w-4 h-4 text-emerald-400" />, action: () => onTriggerAction('EXPORT_CERT') },
  ];

  const filtered = items.filter(
    (item) => item.title.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="relative w-full max-w-2xl bg-[#111116] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Top Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
            <Search className="w-5 h-5 text-[#FF6B35]" />
            <input
              type="text"
              placeholder="Search commands, AST scans, students, or jump to section..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full bg-transparent text-white placeholder-slate-500 font-mono text-sm focus:outline-none"
            />
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm font-mono">
                No commands matching &quot;{query}&quot;
              </div>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    sound.playSuccess();
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left hover:bg-white/5 border border-transparent hover:border-white/10 group transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#FF6B35]/40 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200 group-hover:text-white">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">{item.category}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-[#FF6B35] transform group-hover:translate-x-1 transition-all" />
                </button>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 bg-black/60 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <div className="flex items-center gap-4">
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">↑↓</kbd> Navigate</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">Enter</kbd> Select</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">Esc</kbd> Dismiss</span>
            </div>
            <span className="text-[#FF6B35]">Nexus OS Engine</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
