import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Target, 
  Terminal, 
  Play, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  FileCode,
  Flame
} from 'lucide-react';
import { CURRENT_STUDENT } from '../../data/mockData';
import { ClaudeButton } from '../core/ClaudeButton';
import { sound } from '../../lib/soundEngine';

interface StudentCockpitProps {
  onOpenRepl: () => void;
}

export const StudentCockpit: React.FC<StudentCockpitProps> = ({ onOpenRepl }) => {
  const student = CURRENT_STUDENT;
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'Nexus Cloud DevPod [gVisor Container sandbox: node-rust-2025]',
    'Workspace initialized. Ephemeral storage: 5.0GB allocated.',
    'Ready for compilation.',
  ]);

  const roadmapSteps = [
    { level: 'Level 01', title: 'Data Structures & Algorithmic Rigor', status: 'COMPLETED', grade: '98.2%' },
    { level: 'Level 02', title: 'Operating Systems & Linux Concurrency', status: 'COMPLETED', grade: '96.0%' },
    { level: 'Level 03', title: 'Distributed Systems & Network Consensus', status: 'ACTIVE MISSION', grade: '94.8%' },
    { level: 'Level 04', title: 'Kernel eBPF & Cloud-Native Hypervisors', status: 'LOCKED', grade: 'Target: 95%+' },
  ];

  const handleRunDevPod = () => {
    setIsRunning(true);
    sound.playBurst();
    setTerminalOutput((prev) => [
      ...prev,
      `> cargo build --release`,
      `   Compiling helios-raft-engine v0.4.2 (/workspace)`,
      `   Finished release [optimized] target(s) in 0.48s`,
      `> Running test suite: test_append_entries_quorum...`,
    ]);

    setTimeout(() => {
      setIsRunning(false);
      sound.playSuccess();
      setTerminalOutput((prev) => [
        ...prev,
        `[RAFT_NODE_1] Accepted term 14 from leader 1`,
        `test consensus::raft::test_append_entries_quorum ... ok`,
        `test wal::commit_log::test_segment_fsync ... ok`,
        `\x1b[32m✔ 2 tests passed; 0 failed; 0 ignored (0.12s)\x1b[0m`,
      ]);
    }, 1200);
  };

  return (
    <section id="cockpit-section" className="py-24 border-t border-white/10 bg-[#14120E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-[#CC785C]/15 border border-[#CC785C]/30 text-[#CC785C] text-[10px] font-mono font-bold uppercase">
                CAREER OPERATING SYSTEM
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#EDE8E2] tracking-tight">
              Student Mastery Cockpit.
            </h2>
            <p className="text-xs sm:text-sm text-[#9E978E] max-w-xl font-sans leading-relaxed">
              Transforming technical growth into an active engineering command center with verifiable trajectory milestones.
            </p>
          </div>

          <ClaudeButton
            variant="secondary"
            icon={<Terminal className="w-4 h-4 text-[#CC785C]" />}
            onClick={onOpenRepl}
          >
            Launch Interactive CLI REPL
          </ClaudeButton>
        </div>

        {/* Cockpit Card Monolith */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#1C1A15] border border-white/10 space-y-8 shadow-2xl">
          
          {/* Status Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#CC785C]/40 shadow-xl"
              />
              <div>
                <div className="text-lg font-serif font-bold text-white flex items-center gap-2">
                  {student.name} <span className="text-xs font-mono text-slate-400">{student.handle}</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#4EA37E] text-[#14120E] text-[10px] font-mono font-bold">
                    GTU VERIFIED
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  {student.institutionHierarchy.institute} · {student.institutionHierarchy.department} (Batch {student.institutionHierarchy.batch})
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-right">
                <div className="text-slate-500 text-[10px]">ENGINEERING INDEX</div>
                <div className="text-xl font-serif font-bold text-[#CC785C]">{student.engineeringScore} / 100</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-right">
                <div className="text-slate-500 text-[10px]">NATIONAL RANK</div>
                <div className="text-xl font-serif font-bold text-white">#{student.nationalRank}</div>
              </div>
            </div>
          </div>

          {/* Active Mission & Trajectory Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Active Mission & Cloud DevPod (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-[#CC785C]/15 text-[#CC785C] border border-[#CC785C]/30">
                    <Target className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-mono font-bold text-[#CC785C] uppercase">
                    ACTIVE MISSION · MILESTONE 4 OF 5
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-normal text-white">
                  Implement Raft Split-Vote Quorum Resolution
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  Your codebase (`helios-raft-engine`) must handle election timeout randomization to prevent split-brain quorums under network partitions. AST static checker is auditing branch entropy.
                </p>
              </div>

              {/* In-Browser DevPod Console */}
              <div className="rounded-2xl bg-[#14120E] border border-white/10 overflow-hidden font-mono text-xs">
                <div className="px-4 py-2.5 bg-[#24221C] border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-300 font-bold">
                    <FileCode className="w-3.5 h-3.5 text-[#CC785C]" />
                    <span>src/consensus/raft.rs</span>
                  </div>
                  <ClaudeButton
                    size="sm"
                    variant="sage"
                    disabled={isRunning}
                    icon={<Play className="w-3 h-3" />}
                    onClick={handleRunDevPod}
                  >
                    {isRunning ? 'Running in Sandbox...' : 'Run in Pod'}
                  </ClaudeButton>
                </div>

                {/* Terminal output */}
                <div className="p-4 bg-black/60 text-slate-300 space-y-1 h-36 overflow-y-auto">
                  {terminalOutput.map((line, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {line.startsWith('>') ? (
                        <span className="text-[#CC785C] font-bold">{line}</span>
                      ) : line.includes('passed') ? (
                        <span className="text-[#4EA37E] font-bold">{line}</span>
                      ) : (
                        <span>{line}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 90-Day Contribution Heatmap */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#CC785C]" /> 90-Day Verified Commit Ledger
                  </span>
                  <span className="text-slate-500">384 total commits</span>
                </div>

                <div className="flex flex-wrap gap-1.5 justify-between">
                  {student.contributionHistory.map((day, idx) => {
                    const color = 
                      day.count > 5 ? 'bg-[#CC785C]' :
                      day.count > 2 ? 'bg-[#CC785C]/60' :
                      day.count > 0 ? 'bg-[#CC785C]/25' : 'bg-white/5';
                    return (
                      <div
                        key={idx}
                        title={`${day.date}: ${day.count} commits`}
                        className={`w-3 h-3 rounded-sm ${color} transition-all hover:scale-125 cursor-pointer`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Progression Roadmap & W3C Diplomas (5 cols) */}
            <div className="lg:col-span-5 space-y-6 font-mono text-xs">
              
              {/* Trajectory */}
              <div className="space-y-2">
                <div className="text-slate-400 font-bold uppercase text-[10px]">
                  CURRICULUM TRAJECTORY TO STAFF ARCHITECT
                </div>

                {roadmapSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between transition-colors ${
                      step.status === 'ACTIVE MISSION'
                        ? 'bg-[#CC785C]/10 border-[#CC785C]/50 text-white shadow-md'
                        : step.status === 'COMPLETED'
                        ? 'bg-white/5 border-white/10 text-slate-300'
                        : 'bg-black/40 border-white/5 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {step.status === 'COMPLETED' ? (
                        <CheckCircle2 className="w-4 h-4 text-[#4EA37E] shrink-0" />
                      ) : step.status === 'ACTIVE MISSION' ? (
                        <Flame className="w-4 h-4 text-[#CC785C] shrink-0 animate-pulse" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <div>
                        <div className="font-bold">{step.title}</div>
                        <div className="text-[10px] text-slate-500">{step.level}</div>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold">{step.grade}</span>
                  </div>
                ))}
              </div>

              {/* Cryptographic Diplomas */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                <div className="text-[10px] font-bold uppercase text-slate-400 flex items-center justify-between">
                  <span>W3C VERIFIABLE CREDENTIALS (DIDs)</span>
                  <span className="text-[#4EA37E]">IMMUTABLE PROOF</span>
                </div>

                <div className="space-y-2.5">
                  {student.verifiableBadges.map((badge) => (
                    <div key={badge.id} className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-white flex items-center justify-between">
                        <span>{badge.title}</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-[#4EA37E]" />
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        Hash: {badge.hash} · {badge.issuer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
