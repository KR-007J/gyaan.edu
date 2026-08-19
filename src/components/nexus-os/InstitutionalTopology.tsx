import React, { useState } from 'react';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { sound } from '../../lib/soundEngine';

export const InstitutionalTopology: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<number>(3);

  const hierarchyNodes = [
    { tier: 0, label: 'Country', example: 'India', desc: 'Sovereign data residency boundary' },
    { tier: 1, label: 'State', example: 'Gujarat', desc: 'State technical education board' },
    { tier: 2, label: 'University', example: 'Gujarat Technological University (GTU)', desc: 'Accreditation authority & root Ed25519 signer' },
    { tier: 3, label: 'Institute / College', example: 'L.D. College of Engineering (LDCE)', desc: 'Autonomous campus cluster' },
    { tier: 4, label: 'Department', example: 'Computer Engineering', desc: 'Curriculum & lab rubric manager' },
    { tier: 5, label: 'Branch / Spec', example: 'Distributed & Cyber Systems', desc: 'Specialized lab focus' },
    { tier: 6, label: 'Semester & Batch', example: 'Semester 7 (Batch 2025)', desc: 'Cohort ranking partition' },
    { tier: 7, label: 'Student Profile', example: 'Aarav Sharma (@aarav_dev)', desc: 'Verified portfolio & Git codebase' },
  ];

  return (
    <section id="topology-section" className="py-24 border-t border-white/10 bg-[#09090D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold uppercase">
            ORGANIZATION TOPOLOGY
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Academic Topology Network.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-sans">
            Nexus-Edu natively maps the academic hierarchy with automatic credential inheritance and independent student migration.
          </p>
        </div>

        {/* Interactive Hierarchy Flow Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Step Nodes (7 cols) */}
          <div className="lg:col-span-7 space-y-2 font-mono">
            {hierarchyNodes.map((node) => (
              <button
                key={node.tier}
                onClick={() => {
                  sound.playClick();
                  setSelectedTier(node.tier);
                }}
                className={`w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectedTier === node.tier
                    ? 'bg-[#181820] border-[#FF6B35] shadow-xl shadow-[#FF6B35]/15 translate-x-2'
                    : 'bg-white/5 border-white/5 hover:border-white/15 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    selectedTier === node.tier ? 'bg-[#FF6B35] text-black' : 'bg-white/10 text-slate-400'
                  }`}>
                    {node.tier}
                  </span>
                  <div>
                    <div className="text-xs text-slate-400 uppercase">{node.label}</div>
                    <div className="text-sm font-bold text-white">{node.example}</div>
                  </div>
                </div>

                <ChevronRight className={`w-4 h-4 transition-transform ${
                  selectedTier === node.tier ? 'text-[#FF6B35] translate-x-1' : 'text-slate-600'
                }`} />
              </button>
            ))}
          </div>

          {/* Right: Detailed Node Inspector (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#111116] border border-white/10 space-y-6 shadow-2xl">
            <div className="space-y-1">
              <div className="text-[10px] font-mono text-[#FF6B35] font-bold uppercase">
                HIERARCHY NODE TIER {selectedTier}
              </div>
              <h3 className="text-2xl font-display font-black text-white">
                {hierarchyNodes[selectedTier].label}
              </h3>
              <div className="text-sm font-mono text-amber-400">
                {hierarchyNodes[selectedTier].example}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              {hierarchyNodes[selectedTier].desc}
            </p>

            <div className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-2 text-xs font-mono">
              <div className="text-slate-400 font-bold">AUTOMATED MIGRATION PROTOCOL</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                If an institute is unverified at signup, students exist independently with self-sovereign DIDs. When the institute verifies, academic records migrate with cryptographic proof.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Full FERPA & GDPR cryptographic partition</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
