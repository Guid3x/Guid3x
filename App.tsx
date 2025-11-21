import React, { useState, useEffect, useCallback } from 'react';
import { ClientStatus, LogEntry, Language } from './types';
import { translations } from './translations';
import { StatusBadge } from './components/StatusBadge';
import { Terminal } from './components/Terminal';
import { enhanceMessage } from './services/geminiService';
import { Send, Sparkles, RefreshCw, Smartphone, MessageSquare, AlertTriangle, CheckCircle2, Globe } from 'lucide-react';

const DEFAULT_NUMBER = "+59170570709";
const DEFAULT_MESSAGE = "hola esto es una prueba";

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('es');
  const [status, setStatus] = useState<ClientStatus>(ClientStatus.INITIALIZING);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [qrCode, setQrCode] = useState<string | null>(null);
  
  // Form State
  const [phoneNumber, setPhoneNumber] = useState(DEFAULT_NUMBER);
  const [messageBody, setMessageBody] = useState(DEFAULT_MESSAGE);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const t = translations[language];

  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(),
      type,
      message
    }]);
  }, []);

  // Simulate WhatsApp Web Client lifecycle
  useEffect(() => {
    // Reset logs when language changes if we wanted to clear history, but we'll keep history 
    // and just log the switch if needed. For now, just restarting simulation on mount.
    
    let timeoutId: ReturnType<typeof setTimeout>;

    const startSimulation = () => {
      // Use direct property access from a closure-captured dictionary reference 
      // or use the one in render scope, but useEffect runs after render.
      // We'll use the English/Spanish text corresponding to the default start state 'es'
      // or update strictly when events happen based on current `language`.
      // Since we can't easily access the *current* state in a closure without refs, 
      // we will trust the initial render cycle or use a simpler approach.
      
      // For simplicity in this demo, we'll assume the simulation starts in Spanish (default)
      // or current language if re-mounted.
      
      setStatus(ClientStatus.INITIALIZING);
      addLog(translations[language].logs.initializing, "info");
      addLog(translations[language].logs.browserLaunched, "info");

      timeoutId = setTimeout(() => {
        setStatus(ClientStatus.QR_READY);
        const mockQR = `2@${Math.random().toString(36).substring(2)},${Math.random().toString(36).substring(2)},${Math.random().toString(36).substring(2)},${Math.random().toString(36).substring(2)}==`;
        setQrCode(mockQR);
        addLog(translations[language].logs.qrReceived, "success");
        addLog(translations[language].logs.waitingScan, "warning");
      }, 2000);
    };

    startSimulation();

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount, we don't want to restart simulation just because language changed

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const handleSimulateScan = () => {
    if (status !== ClientStatus.QR_READY) return;
    
    setStatus(ClientStatus.AUTHENTICATING);
    setQrCode(null);
    addLog(t.logs.qrScanned, "info");

    setTimeout(() => {
      setStatus(ClientStatus.READY);
      addLog(t.logs.clientReady, "success");
      addLog(t.logs.wwebjsInit, "info");
    }, 2000);
  };

  const handleRestart = () => {
    setStatus(ClientStatus.INITIALIZING);
    setQrCode(null);
    setLogs([]);
    addLog(t.logs.restarting, "warning");
    
    setTimeout(() => {
      setStatus(ClientStatus.QR_READY);
      const mockQR = `2@${Math.random().toString(36).substring(2)}`;
      setQrCode(mockQR);
      addLog(t.logs.newQr, "success");
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!phoneNumber || !messageBody) {
      addLog(t.logs.errorEmpty, "error");
      return;
    }

    addLog(`${t.logs.sending} ${phoneNumber}...`, "info");
    
    // Simulate network delay
    setTimeout(() => {
      addLog(`${t.logs.sent} ${phoneNumber}`, "success");
    }, 800);
  };

  const handleGeminiEnhance = async () => {
    if (!messageBody) return;
    
    setIsEnhancing(true);
    addLog(t.logs.enhancing, "info");
    
    const enhanced = await enhanceMessage(messageBody, 'friendly', language);
    
    setMessageBody(enhanced);
    addLog(t.logs.enhanced, "success");
    setIsEnhancing(false);
  };

  const qrImageUrl = qrCode 
    ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCode)}&color=10b981&bgcolor=0f172a`
    : null;

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      {/* Language Switcher */}
      <div className="w-full max-w-5xl flex justify-end mb-4">
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700"
        >
          <Globe size={14} />
          <span>{language === 'es' ? 'English' : 'Español'}</span>
        </button>
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Panel: Status & Control */}
        <div className="lg:col-span-1 space-y-6">
          {/* Connection Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden">
             {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-400"></div>
            
            <div className="mb-6 mt-2">
              <StatusBadge status={status} language={language} />
            </div>

            <div className="w-64 h-64 bg-slate-950 rounded-xl border-2 border-dashed border-slate-800 flex items-center justify-center mb-6 relative group">
              {status === ClientStatus.INITIALIZING && (
                <div className="text-slate-500 animate-pulse flex flex-col items-center">
                  <Smartphone size={48} className="mb-2 opacity-50" />
                  <span className="text-sm">{t.status[ClientStatus.INITIALIZING].subtext}</span>
                </div>
              )}
              
              {status === ClientStatus.QR_READY && qrImageUrl && (
                <div className="relative p-2 bg-white rounded-lg">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrImageUrl} alt="QR Code" className="w-48 h-48 object-contain" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-lg">
                    <button 
                      onClick={handleSimulateScan}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg transform hover:scale-105 transition-all"
                    >
                      {t.ui.simulateScan}
                    </button>
                  </div>
                </div>
              )}

              {status === ClientStatus.AUTHENTICATING && (
                 <div className="text-blue-400 flex flex-col items-center">
                  <RefreshCw size={48} className="mb-2 animate-spin" />
                  <span className="text-sm">{t.status[ClientStatus.AUTHENTICATING].subtext}</span>
                </div>
              )}

              {status === ClientStatus.READY && (
                 <div className="text-emerald-400 flex flex-col items-center">
                  <CheckCircle2 size={64} className="mb-2" />
                  <span className="text-sm font-medium text-emerald-500">{t.ui.connected}</span>
                  <span className="text-xs text-slate-500 mt-1">{t.ui.sessionActive}</span>
                </div>
              )}
            </div>

            {status === ClientStatus.READY && (
               <button 
               onClick={handleRestart}
               className="text-xs text-slate-500 hover:text-red-400 underline decoration-slate-700 underline-offset-4 transition-colors"
             >
               {t.ui.disconnect}
             </button>
            )}
             {status === ClientStatus.QR_READY && (
               <p className="text-xs text-slate-500 px-4">
                 {t.ui.openWaInstructions}
               </p>
            )}
          </div>

          {/* Info Card */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-xs text-slate-400">
            <div className="flex items-start gap-2">
              <AlertTriangle className="text-yellow-500 shrink-0" size={16} />
              <p>
                <strong className="text-slate-300">{t.ui.noteTitle}</strong> {t.ui.noteBody}
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel: Message Composer & Logs */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Message Composer */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex-1">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <MessageSquare className="text-green-500" />
              {t.ui.composerTitle}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">
                  {t.ui.phoneLabel}
                </label>
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1234567890"
                  disabled={status !== ClientStatus.READY}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-mono"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                    {t.ui.messageLabel}
                  </label>
                  <button
                    onClick={handleGeminiEnhance}
                    disabled={status !== ClientStatus.READY || !messageBody || isEnhancing}
                    className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 disabled:opacity-50 transition-colors"
                  >
                    <Sparkles size={12} />
                    {isEnhancing ? t.ui.enhancingButton : t.ui.aiPolish}
                  </button>
                </div>
                <textarea
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder={language === 'es' ? "Escribe tu mensaje aquí..." : "Type your message here..."}
                  disabled={status !== ClientStatus.READY}
                  rows={5}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                />
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={handleSendMessage}
                  disabled={status !== ClientStatus.READY || !phoneNumber || !messageBody}
                  className="flex-1 bg-green-600 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-green-900/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  <Send size={18} />
                  {t.ui.sendButton}
                </button>

                {/* Fallback for demo purposes to actually open WhatsApp */}
                <a 
                  href={`https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(messageBody)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-3 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors ${status !== ClientStatus.READY ? 'pointer-events-none opacity-50' : ''}`}
                  title={t.ui.openRealWa}
                >
                  <Smartphone size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Logs Terminal */}
          <Terminal logs={logs} onClear={() => setLogs([])} language={language} />
        </div>
      </div>
    </div>
  );
};

export default App;
