import React, { useEffect, useRef } from 'react';
import { LogEntry, Language } from '../types';
import { translations } from '../translations';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';

interface TerminalProps {
  logs: LogEntry[];
  onClear: () => void;
  language: Language;
}

export const Terminal: React.FC<TerminalProps> = ({ logs, onClear, language }) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const t = translations[language].logs;

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-64 bg-slate-950 rounded-lg border border-slate-800 overflow-hidden shadow-inner">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center space-x-2 text-slate-400">
          <TerminalIcon size={14} />
          <span className="text-xs font-mono font-bold uppercase tracking-wider">{t.title}</span>
        </div>
        <button 
          onClick={onClear}
          className="text-slate-500 hover:text-red-400 transition-colors"
          title={t.clear}
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1">
        {logs.length === 0 && (
          <div className="text-slate-600 italic">{t.empty}</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex items-start space-x-2">
            <span className="text-slate-500 shrink-0">
              [{log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
            </span>
            <span className={`break-all ${
              log.type === 'error' ? 'text-red-400' :
              log.type === 'success' ? 'text-green-400' :
              log.type === 'warning' ? 'text-yellow-400' :
              'text-blue-300'
            }`}>
              {log.type === 'info' && '> '}
              {log.type === 'success' && '✔ '}
              {log.type === 'error' && '✖ '}
              {log.type === 'warning' && '⚠ '}
              {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
