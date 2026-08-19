import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';
import { sound } from '../../lib/soundEngine';

interface LogLine {
  text: string;
  type: 'cmd' | 'output' | 'error' | 'success';
}

export const DeveloperRepl: React.FC = () => {
  const [inputCommand, setInputCommand] = useState('');
  const [copied, setCopied] = useState(false);
  const installCmd = 'curl -sSL https://gyaan.edu/install.sh | bash';
  const [logs, setLogs] = useState<LogLine[]>([
    { text: 'Gyaan.edu CLI v1.0.0 (x86_64-unknown-linux-musl)', type: 'output' },
    { text: 'Type `help` or `gyaan --help` to list available commands.', type: 'output' },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCopy = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleRunCommand = (cmdStr?: string) => {
    const raw = cmdStr || inputCommand;
    if (!raw.trim()) return;

    sound.playBurst();
    const cmd = raw.trim();
    setLogs((prev) => [...prev, { text: `$ ${cmd}`, type: 'cmd' }]);
    if (!cmdStr) setInputCommand('');

    setTimeout(() => {
      sound.playSuccess();
      if (cmd === 'help' || cmd === 'gyaan --help') {
        setLogs((prev) => [
          ...prev,
          { text: 'AVAILABLE COMMANDS:', type: 'success' },
          { text: '  gyaan scan              Run full AST cyclomatic complexity & security audit', type: 'output' },
          { text: '  gyaan score             Calculate composite Student Engineering Index', type: 'output' },
          { text: '  gyaan w3c --verify      Validate Ed25519 digital diplomas on GTU ledger', type: 'output' },
          { text: '  clear                   Clear terminal buffer', type: 'output' },
        ]);
      } else if (cmd === 'clear') {
        setLogs([]);
      } else if (cmd === 'gyaan scan') {
        setLogs((prev) => [
          ...prev,
          { text: 'Parsing repository AST tree (Tree-sitter)...', type: 'output' },
          { text: '✔ Mean Cyclomatic Complexity: 4.2 (Optimal)', type: 'success' },
          { text: '✔ Human Authorship Entropy: 88.4%', type: 'success' },
          { text: '✔ Zero SAST Vulnerabilities Found.', type: 'success' },
        ]);
      } else if (cmd === 'gyaan score') {
        setLogs((prev) => [
          ...prev,
          { text: 'Engineering Score for @aarav_dev: 94.85 / 100 [Rank #14 National]', type: 'success' },
        ]);
      } else if (cmd === 'gyaan w3c --verify') {
        setLogs((prev) => [
          ...prev,
          { text: '✔ Signed with GTU Institutional Root Key (Ed25519) [IMMUTABLE VALID]', type: 'success' },
        ]);
      } else {
        setLogs((prev) => [
          ...prev,
          { text: `Command not recognized: '${cmd}'. Type 'help' for options.`, type: 'error' },
        ]);
      }
    }, 350);
  };

  return (
    <section className="py-24 border-t border-white/10 bg-[#14120E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#CC785C]/10 border border-[#CC785C]/30 text-[#CC785C] text-xs font-mono font-bold uppercase">
              DEVELOPER CLI & TERMINAL
            </span>
            <h2 className="text-3xl font-serif font-normal text-white">
              Direct Terminal Integration.
            </h2>
            <p className="text-xs sm:text-sm text-[#9E978E] font-sans max-w-xl">
              Run automated AST audits, verify cryptographic diplomas, and push commits to the institutional graph directly from your shell.
            </p>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap gap-2">
            {['gyaan scan', 'gyaan score', 'gyaan w3c --verify', 'help'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleRunCommand(cmd)}
                className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#CC785C]/40 text-xs font-mono text-[#EDE8E2] hover:text-white transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Copyable Install Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1A15] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs shadow-xl">
          <div className="flex items-center gap-3 text-slate-200 overflow-x-auto">
            <span className="text-[#CC785C] font-bold">$</span>
            <code>{installCmd}</code>
          </div>

          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4EA37E]" />
                <span className="text-[#4EA37E]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Command</span>
              </>
            )}
          </button>
        </div>

        {/* Terminal Screen */}
        <div className="rounded-3xl bg-black border border-white/15 overflow-hidden shadow-2xl font-mono text-xs">
          <div className="px-4 py-3 bg-[#1C1A15] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-slate-400 text-[11px]">gyaan-cli — zsh emulator</span>
            </div>
            <span className="text-[10px] text-slate-500">BASH / ZSH SHELL</span>
          </div>

          <div className="p-6 space-y-2 min-h-64 max-h-[380px] overflow-y-auto">
            {logs.map((log, i) => (
              <div
                key={i}
                className={
                  log.type === 'cmd'
                    ? 'text-[#CC785C] font-bold'
                    : log.type === 'success'
                    ? 'text-[#4EA37E]'
                    : log.type === 'error'
                    ? 'text-red-400'
                    : 'text-slate-300'
                }
              >
                {log.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="p-3 bg-[#1C1A15] border-t border-white/10 flex items-center gap-2">
            <span className="text-[#CC785C] font-bold pl-2">$</span>
            <input
              type="text"
              placeholder="Type command ('gyaan scan', 'gyaan score', 'help')..."
              value={inputCommand}
              onChange={(e) => setInputCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRunCommand();
              }}
              className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder-slate-600"
            />
            <button
              onClick={() => handleRunCommand()}
              className="px-3.5 py-1.5 rounded-lg bg-[#CC785C] text-[#14120E] font-bold text-xs hover:bg-[#D97757] cursor-pointer"
            >
              Execute
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
