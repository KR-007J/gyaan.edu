import React from 'react';
import { Cpu, ShieldCheck, Terminal, UserCheck, ArrowRight } from 'lucide-react';
import { sound } from '../../lib/soundEngine';

export const ArchitecturalPrimitives: React.FC<{ onExploreFeature: (featureId: string) => void }> = ({
  onExploreFeature,
}) => {
  const primitives = [
    {
      id: 'ast-engine',
      num: '01',
      title: 'Tree-Sitter AST Quality Scorer',
      desc: 'Parses codebases into abstract syntax trees to compute branch cyclomatic complexity, test assertions, and memory allocation profiles in microseconds.',
      badge: 'Zero-Allocation Parser',
      color: '#CC785C',
      metric: '38ms AST Parse Time · Grade A+',
    },
    {
      id: 'w3c-did',
      num: '02',
      title: 'W3C Verifiable Credentials (DIDs)',
      desc: 'Cryptographic Ed25519 digital diplomas issued directly by university Dean offices and permanently bound to student commit hashes.',
      badge: 'Self-Sovereign DID',
      color: '#4EA37E',
      metric: 'GTU Root Key Signed · Immutable',
    },
    {
      id: 'devpods',
      num: '03',
      title: 'In-Browser gVisor Cloud DevPods',
      desc: 'Zero-install ephemeral development environments with preconfigured LLVM, Rust, CUDA, and PyTorch toolchains running in microVM sandboxes.',
      badge: 'gVisor / Kata Sandboxed',
      color: '#D4A359',
      metric: '< 1.8s Cold Start · 5GB Ephemeral Quota',
    },
    {
      id: 'recruiter-radar',
      num: '04',
      title: 'Zero-Noise Recruiter Talent Radar',
      desc: 'Direct candidate discovery querying verified AST percentiles, systems design depth, and verified research citations, bypassing ATS keywords.',
      badge: 'High-Signal Matching',
      color: '#CC785C',
      metric: 'Top 0.1% Filter · Encrypted Direct Channel',
    },
  ];

  return (
    <section className="py-24 border-t border-white/10 bg-[#14120E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="px-3 py-1 rounded-full bg-[#CC785C]/10 border border-[#CC785C]/30 text-[#CC785C] text-xs font-mono font-bold uppercase">
            ARCHITECTURAL PRIMITIVES
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#EDE8E2] tracking-tight">
            Four Core Pillars of the Platform.
          </h2>
          <p className="text-sm sm:text-base text-[#9E978E] font-sans">
            Engineered from first principles to replace fragmented developer tools with a high-performance verified ecosystem.
          </p>
        </div>

        {/* 4 Clean Monolith Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {primitives.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                sound.playClick();
                onExploreFeature(p.id);
              }}
              className="p-6 sm:p-8 rounded-3xl bg-[#1C1A15] border border-white/10 hover:border-[#CC785C]/40 transition-all cursor-pointer space-y-6 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: p.color, backgroundColor: `${p.color}15`, borderColor: `${p.color}30` }}
                    className="px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold"
                  >
                    PILLAR {p.num}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{p.badge}</span>
                </div>

                <h3 className="text-2xl font-serif font-normal text-white group-hover:text-[#CC785C] transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 font-mono text-xs flex items-center justify-between text-slate-400">
                <span className="text-[#4EA37E] font-semibold">{p.metric}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
