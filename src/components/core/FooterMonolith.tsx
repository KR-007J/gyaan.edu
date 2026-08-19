import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const FooterMonolith: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#14120E] pt-16 pb-12 font-sans text-xs text-[#9E978E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-[#CC785C]/15 border border-[#CC785C]/30 flex items-center justify-center font-serif text-[#CC785C] text-sm shadow">
                ✦
              </div>
              <span className="font-serif italic font-bold text-base text-white tracking-tight">
                gyaan<span className="text-[#CC785C]">.edu</span>
              </span>
            </div>
            <p className="text-xs text-[#9E978E] max-w-sm leading-relaxed">
              The verified academic developer operating system. Tree-sitter AST audits, in-browser sandboxed DevPods, W3C cryptographic diplomas, and direct recruiter discovery.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#4EA37E]">
              <span className="w-2 h-2 rounded-full bg-[#4EA37E] animate-pulse" />
              <span>All Systems Operational · 99.99% Global SLA</span>
            </div>
          </div>

          <div className="space-y-3 font-mono">
            <div className="text-white font-bold text-xs uppercase">Engineers</div>
            <ul className="space-y-2 text-[#9E978E] text-xs font-sans">
              <li><a href="#cockpit-section" className="hover:text-white transition-colors">Mastery Cockpit</a></li>
              <li><a href="#cockpit-section" className="hover:text-white transition-colors">In-Browser DevPod</a></li>
              <li><a href="#cockpit-section" className="hover:text-white transition-colors">AST Quality Engine</a></li>
              <li><a href="#cockpit-section" className="hover:text-white transition-colors">W3C DID Badges</a></li>
            </ul>
          </div>

          <div className="space-y-3 font-mono">
            <div className="text-white font-bold text-xs uppercase">Recruiters</div>
            <ul className="space-y-2 text-[#9E978E] text-xs font-sans">
              <li><a href="#recruiter-section" className="hover:text-white transition-colors">Talent Radar</a></li>
              <li><a href="#recruiter-section" className="hover:text-white transition-colors">Candidate AST Dossiers</a></li>
              <li><a href="#recruiter-section" className="hover:text-white transition-colors">Direct Encrypted Channel</a></li>
              <li><a href="#recruiter-section" className="hover:text-white transition-colors">Zero-Noise Filtering</a></li>
            </ul>
          </div>

          <div className="space-y-3 font-mono">
            <div className="text-white font-bold text-xs uppercase">Universities</div>
            <ul className="space-y-2 text-[#9E978E] text-xs font-sans">
              <li><a href="#topology-section" className="hover:text-white transition-colors">Institutional Node</a></li>
              <li><a href="#topology-section" className="hover:text-white transition-colors">Automated Grading Rubrics</a></li>
              <li><a href="#topology-section" className="hover:text-white transition-colors">FERPA / GDPR Partition</a></li>
              <li><a href="#topology-section" className="hover:text-white transition-colors">Accreditation Exports</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <div>
            © 2026 Gyaan.edu Platform Inc. Verified by Gujarat Technological University (GTU) & Academic Ledger Standards.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#EDE8E2]">
              <Lock className="w-3 h-3 text-[#4EA37E]" /> Ed25519 Root Key Verified
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
