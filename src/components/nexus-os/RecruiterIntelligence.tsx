import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sparkles, CheckCircle2, Send, Mail, MapPin, Search } from 'lucide-react';
import { MOCK_RECRUITER_CANDIDATES } from '../../data/mockData';
import { NexusButton } from '../core/NexusButton';
import { sound } from '../../lib/soundEngine';

export const RecruiterIntelligence: React.FC = () => {
  const [candidates] = useState(MOCK_RECRUITER_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState(MOCK_RECRUITER_CANDIDATES[0]);
  const [invited, setInvited] = useState(false);

  const handleSendInvite = () => {
    sound.playSuccess();
    setInvited(true);
    setTimeout(() => setInvited(false), 3000);
  };

  return (
    <section id="recruiter-section" className="py-24 border-t border-white/10 bg-[#09090D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase">
                ZERO-NOISE RECRUITMENT RADAR
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              High-Signal Talent Intelligence.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-sans leading-relaxed">
              Recruit top university developers based on authenticated AST code quality percentiles and real systems projects.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
            <Sparkles className="w-4 h-4 text-[#FF6B35]" />
            <span>Filtering Top 0.1% Percentile Engineers</span>
          </div>
        </div>

        {/* Candidate List + Dossier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Candidate List (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-slate-500 uppercase font-bold px-1">
              Top Matched Engineers ({candidates.length})
            </div>

            {candidates.map((cand) => (
              <div
                key={cand.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedCandidate(cand);
                }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                  selectedCandidate.id === cand.id
                    ? 'bg-[#181820] border-[#FF6B35] shadow-xl shadow-[#FF6B35]/10'
                    : 'bg-[#111116] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/10"
                    />
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-1.5">
                        {cand.name}
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">{cand.university}</div>
                      <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-600" /> {cand.location}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-base font-display font-black text-[#FF6B35]">
                      {cand.engineeringScore}
                    </div>
                    <div className="text-[9px] font-mono text-slate-500">INDEX SCORE</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/5">
                  {cand.topSkills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Candidate Dossier (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#111116] border border-white/10 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#10B981] px-2.5 py-0.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25">
                  INSTITUTE VERIFIED · GRADUATING {selectedCandidate.gradYear}
                </span>
                <h3 className="text-2xl font-display font-black text-white mt-2">
                  {selectedCandidate.name}
                </h3>
                <p className="text-xs font-mono text-slate-400">{selectedCandidate.department}</p>
              </div>

              <div className="text-right">
                <div className="text-3xl font-display font-black text-[#10B981]">
                  {selectedCandidate.hiringReadinessScore}%
                </div>
                <div className="text-[10px] font-mono text-slate-400">AI HIRING READINESS</div>
              </div>
            </div>

            {/* AI Summary */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
              <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF6B35]" /> AI Codebase & Research Synthesis
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {selectedCandidate.aiReadinessSummary}
              </p>
            </div>

            {/* Percentile Stats */}
            <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] text-slate-400">CODE QUALITY</div>
                <div className="text-sm font-bold text-emerald-400 mt-1">Top 0.05%</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] text-slate-400">SYSTEMS DESIGN</div>
                <div className="text-sm font-bold text-amber-400 mt-1">Top 0.1%</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] text-slate-400">RESEARCH CITATIONS</div>
                <div className="text-sm font-bold text-purple-400 mt-1">25 Citations</div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>Encrypted Recruiter Channel</span>
              </div>

              <NexusButton
                variant="primary"
                icon={invited ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                onClick={handleSendInvite}
              >
                {invited ? 'Interview Invite Dispatched!' : 'Fast-Track Interview Invite'}
              </NexusButton>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
