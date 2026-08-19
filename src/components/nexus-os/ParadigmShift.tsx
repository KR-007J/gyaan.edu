import React, { useState } from 'react';
import { XCircle, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { sound } from '../../lib/soundEngine';

export const ParadigmShift: React.FC = () => {
  const [activeSide, setActiveSide] = useState<'broken' | 'verified'>('verified');

  return (
    <section id="shift-section" className="py-24 border-t border-white/10 bg-[#14120E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="px-3 py-1 rounded-full bg-[#CC785C]/10 border border-[#CC785C]/30 text-[#CC785C] text-xs font-mono font-bold uppercase">
            THE PARADIGM SHIFT
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#EDE8E2] tracking-tight">
            Why the Old System is Broken.
          </h2>
          <p className="text-sm sm:text-base text-[#9E978E] font-sans leading-relaxed">
            The developer hiring and university education model was built for the 2010s. Here is why the industry is shifting to verifiable proof of competence.
          </p>
        </div>

        {/* Side-by-Side Dual Architecture Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left: The Broken Era (2010 - 2024) */}
          <div
            onClick={() => {
              sound.playClick();
              setActiveSide('broken');
            }}
            className={`p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer space-y-6 flex flex-col justify-between ${
              activeSide === 'broken'
                ? 'bg-[#1C1816] border-red-500/40 shadow-2xl shadow-red-500/5'
                : 'bg-[#1C1A15] border-white/5 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
                  THE BROKEN ERA (2010–2024)
                </span>
                <ShieldAlert className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-2xl font-serif font-normal text-white">
                Resume Spam & Unverified Signals
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Students optimize for ATS keyword stuffing, copy-paste GitHub commit green squares, and send 400+ cold applications only to be rejected by automated keyword filters.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {[
                { title: 'Unverified GitHub Commits', sub: 'Easily faked green squares and copied tutorial code' },
                { title: 'Keyword-Stuffed PDF Resumes', sub: '90% rejected by ATS before a human engineer looks' },
                { title: 'Unrunnable Classroom Assignments', sub: 'Zipped files submitted to outdated LMS with manual grading' },
                { title: '$4,000+ Campus Hire Cost', sub: 'High recruiter filtering friction and low candidate trust' },
              ].map((item, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-red-950/20 border border-red-500/15 flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-bold">{item.title}</div>
                    <div className="text-[11px] text-slate-400">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-mono text-red-400 pt-2">
              Outcome: High rejection rates, unequal hardware opportunities, zero proof.
            </div>
          </div>

          {/* Right: The Verified Era (Nexus-Edu 2026) */}
          <div
            onClick={() => {
              sound.playClick();
              setActiveSide('verified');
            }}
            className={`p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer space-y-6 flex flex-col justify-between ${
              activeSide === 'verified'
                ? 'bg-[#181F1A] border-[#4EA37E]/40 shadow-2xl shadow-[#4EA37E]/10'
                : 'bg-[#1C1A15] border-white/5 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#4EA37E]/20 text-[#4EA37E] border border-[#4EA37E]/30">
                  THE VERIFIED ERA (NEXUS-EDU 2026)
                </span>
                <ShieldCheck className="w-5 h-5 text-[#4EA37E]" />
              </div>
              <h3 className="text-2xl font-serif font-normal text-white">
                Authentic AST Proof & Direct Talent Radar
              </h3>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Students build in sandboxed cloud DevPods with automated Tree-sitter AST audits, earning W3C cryptographic diplomas verified directly by universities.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {[
                { title: 'Tree-Sitter AST Quality Scorer', sub: 'Concrete branch metrics, cyclomatic depth & memory safety' },
                { title: 'AI Code Authorship Entropy', sub: 'Differentiates true human architecture from copy-pasted LLMs' },
                { title: 'W3C DID Cryptographic Diplomas', sub: 'Ed25519 digital achievements verified by GTU / Universities' },
                { title: 'Zero-Noise Recruiter Radar', sub: 'Direct interviews based on verified engineering percentiles' },
              ].map((item, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-emerald-950/20 border border-[#4EA37E]/20 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#4EA37E] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-bold">{item.title}</div>
                    <div className="text-[11px] text-slate-300">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-mono text-[#4EA37E] pt-2">
              Outcome: Meritocratic hiring, verified competency, 100% equal browser hardware.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
