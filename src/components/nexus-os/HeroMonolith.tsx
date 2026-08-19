import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  FileCode, 
  ShieldCheck, 
  ChevronDown, 
  ChevronRight,
  Sparkles,
  Zap,
  Layers,
  Code2
} from 'lucide-react';
import { ClaudeButton } from '../core/ClaudeButton';
import { Interactive3DScene } from '../canvas/Interactive3DScene';
import { sound } from '../../lib/soundEngine';

interface HeroMonolithProps {
  onExploreCockpit: () => void;
  onExploreRecruiter: () => void;
}

export const HeroMonolith: React.FC<HeroMonolithProps> = ({
  onExploreCockpit,
  onExploreRecruiter,
}) => {
  const [selectedSnippet, setSelectedSnippet] = useState<'raft' | 'lsm' | 'crdt'>('raft');
  const [isCompiling, setIsCompiling] = useState(false);
  const [runSuccess, setRunSuccess] = useState(false);
  const [isThoughtOpen, setIsThoughtOpen] = useState(true);
  const [activeArtifactTab, setActiveArtifactTab] = useState<'code' | 'ast' | 'terminal'>('code');

  const snippets = {
    raft: {
      file: 'src/consensus/raft.rs',
      lang: 'Rust 1.78',
      code: `// Helios Asynchronous Raft Consensus Engine
// Author: Aarav Sharma (@aarav_dev) · GTU LDCE '25
// AST Verification: 97.4/100 · Miri Formal Model Checked

use std::sync::atomic::{AtomicU64, Ordering};

pub async fn handle_append_entries(
    &mut self,
    term: u64,
    leader_id: u64,
    entries: Vec<u8>,
) -> Result<bool, RaftError> {
    let current = self.current_term.load(Ordering::Acquire);
    if term < current {
        return Ok(false); // Reject stale leader term
    }
    self.current_term.store(term, Ordering::Release);
    self.state = NodeRole::Follower;
    Ok(true)
}`,
      complexity: '4.2 (Optimal)',
      testCov: '98.6%',
      entropy: '88.4% Human',
      thoughtProcess: 'Evaluated 48 Tree-sitter AST nodes. Verified zero memory allocations in append_entries loop. Verified thread-safe atomic term load/store with Acquire-Release ordering.',
    },
    lsm: {
      file: 'src/storage/lsm_tree.cpp',
      lang: 'C++20',
      code: `// Vortex Vector LSM Tree · HNSW Cosine Indexing
template <typename Key, typename Value>
class MemTable {
public:
    void Insert(const Key& key, const Value& val) {
        std::lock_guard<std::mutex> lock(write_mtx_);
        skiplist_.Insert({key, val});
        byte_size_ += sizeof(key) + val.size();
    }
};`,
      complexity: '5.8 (Moderate)',
      testCov: '91.2%',
      entropy: '92.1% Human',
      thoughtProcess: 'Checked AVX-512 vector alignment. Verified thread synchronization with std::lock_guard. Evaluated skiplist insertion cost O(log N).',
    },
    crdt: {
      file: 'src/crdt/state_sync.ts',
      lang: 'TypeScript',
      code: `// Nexus State-based CRDT Sync over WebRTC Mesh
export class CRDTDocument {
  private stateVector: Map<string, number> = new Map();

  public merge(delta: Uint8Array): void {
    const remoteChanges = decodeBinaryDelta(delta);
    this.applyConflictFreeVector(remoteChanges);
  }
}`,
      complexity: '3.9 (Low)',
      testCov: '94.0%',
      entropy: '86.0% Human',
      thoughtProcess: 'Validated state-based CRDT convergence proof. Checked delta compression packing into Uint8Array binary frames (<2KB/s).',
    },
  };

  const current = snippets[selectedSnippet];

  const handleRunCode = () => {
    setIsCompiling(true);
    setRunSuccess(false);
    sound.playBurst();

    setTimeout(() => {
      setIsCompiling(false);
      setRunSuccess(true);
      sound.playSuccess();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.75 },
          colors: ['#CC785C', '#4EA37E', '#D4A359', '#D97757'],
        });
      } catch {
        // Ignore
      }
      setTimeout(() => setRunSuccess(false), 5000);
    }, 1100);
  };

  return (
    <section className="relative pt-12 pb-24 sm:pt-20 sm:pb-32 overflow-hidden flex flex-col justify-center min-h-[92vh]">
      {/* 3D Holographic Lattice Background */}
      <div className="absolute inset-0 z-0 opacity-35 hover:opacity-65 transition-opacity duration-700 pointer-events-none">
        <Interactive3DScene accentColor="#CC785C" />
      </div>

      {/* Warm Ambient Spatial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#CC785C]/15 via-amber-500/5 to-transparent rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Editorial Headline Header */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#EDE8E2] font-mono text-xs shadow-md backdrop-blur-2xl"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CC785C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CC785C]"></span>
            </span>
            <span>CLAUDE-NATIVE PROOF OF COMPETENCE · GUJARAT TECHNOLOGICAL UNIVERSITY</span>
          </motion.div>

          {/* Master Editorial Serif Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.05 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-[#EDE8E2] leading-[1.08]"
          >
            The Verified Engineering <br />
            <span className="italic text-[#CC785C]">Ledger.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.1 }}
            className="text-base sm:text-xl text-[#9E978E] font-sans max-w-3xl mx-auto leading-relaxed"
          >
            Where student codebases are mathematically fingerprinted by Tree-sitter ASTs, executed in sandboxed browser DevPods, and signed with institutional W3C DIDs for direct recruiter discovery.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <ClaudeButton
              size="lg"
              variant="primary"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={onExploreCockpit}
            >
              Open Student Mastery Cockpit
            </ClaudeButton>

            <ClaudeButton
              size="lg"
              variant="secondary"
              icon={<Terminal className="w-4 h-4 text-[#CC785C]" />}
              onClick={onExploreRecruiter}
            >
              Explore Recruiter Talent Radar
            </ClaudeButton>
          </motion.div>
        </div>

        {/* Claude-Style Artifacts Workbench Dock */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.2 }}
          className="max-w-5xl mx-auto rounded-3xl bg-[#1C1A15] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-2xl"
        >
          {/* Claude Thought Reasoning Accordion */}
          <div className="px-5 py-3.5 bg-[#24221C] border-b border-white/10 flex items-center justify-between font-sans text-xs">
            <button
              onClick={() => {
                sound.playClick();
                setIsThoughtOpen(!isThoughtOpen);
              }}
              className="flex items-center gap-2 text-[#9E978E] hover:text-[#EDE8E2] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#CC785C]" />
              <span className="font-mono text-[11px]">Thought for 3.8s</span>
              <span className="text-slate-400">·</span>
              <span className="font-medium text-slate-300">Auditing {current.file} AST branch complexity</span>
              {isThoughtOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            <span className="text-[11px] font-mono text-[#4EA37E] font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Grade A+ Verified
            </span>
          </div>

          {/* Expanded Thought Reasoning Content */}
          <AnimatePresence>
            {isThoughtOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-5 py-3 bg-[#1C1A15]/80 border-b border-white/5 font-sans text-xs text-[#9E978E] leading-relaxed"
              >
                {current.thoughtProcess}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Artifact Titlebar & Tab Controls */}
          <div className="px-5 py-3 bg-[#181612] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2">
              {[
                { id: 'raft', label: 'raft.rs', lang: 'Rust' },
                { id: 'lsm', label: 'lsm_tree.cpp', lang: 'C++' },
                { id: 'crdt', label: 'state_sync.ts', lang: 'TS' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedSnippet(tab.id as 'raft' | 'lsm' | 'crdt');
                  }}
                  className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                    selectedSnippet === tab.id
                      ? 'bg-[#CC785C]/20 text-[#EDE8E2] font-bold border border-[#CC785C]/40'
                      : 'text-[#9E978E] hover:text-white'
                  }`}
                >
                  <FileCode className="w-3 h-3 text-[#CC785C]" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ClaudeButton
                size="sm"
                variant="primary"
                disabled={isCompiling}
                icon={<Play className="w-3 h-3" />}
                onClick={handleRunCode}
              >
                {isCompiling ? 'Running Sandbox...' : 'Run in DevPod'}
              </ClaudeButton>
            </div>
          </div>

          {/* Code Window & AST Telemetry */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto">
              <pre className="text-slate-300">
                <code>{current.code}</code>
              </pre>
            </div>

            <div className="lg:col-span-4 p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3 font-mono text-xs">
              <div className="text-[10px] text-[#9E978E] font-bold uppercase flex items-center justify-between">
                <span>AST VERIFIED METRICS</span>
                <span className="text-[#CC785C]">TIER 1 GRADE</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between p-2.5 rounded-xl bg-white/5">
                  <span className="text-slate-400">Cyclomatic Complexity</span>
                  <span className="text-[#4EA37E] font-bold">{current.complexity}</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl bg-white/5">
                  <span className="text-slate-400">Test Branch Coverage</span>
                  <span className="text-[#4EA37E] font-bold">{current.testCov}</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl bg-white/5">
                  <span className="text-slate-400">Authorship Entropy</span>
                  <span className="text-[#D4A359] font-bold">{current.entropy}</span>
                </div>
              </div>

              {runSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-2.5 rounded-xl bg-[#4EA37E]/20 border border-[#4EA37E]/40 text-[#4EA37E] text-[11px] font-bold flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Compiled in gVisor sandbox · Zero memory leaks
                </motion.div>
              )}
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
