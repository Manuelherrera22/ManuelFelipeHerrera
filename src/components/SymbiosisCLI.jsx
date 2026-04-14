import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Terminal, X, Minimize2, Maximize2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SymbiosisCLI = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([]);
  const outputEndRef = useRef(null);
  
  // Initialize with boot sequence
  useEffect(() => {
    if (isOpen && history.length === 0) {
      setHistory([
        { type: 'sys', text: t('cli.booting') },
        { type: 'sys', text: t('cli.connected') }
      ]);
    }
  }, [isOpen, t, history.length]);

  // Auto-scroll
  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.trim().toLowerCase();
    const newHistory = [...history, { type: 'input', text: `bio_ai_bridge@manuel:~$ ${cmd}` }];
    
    setInputVal('');

    setTimeout(() => {
      let response = [];
      switch (cmd) {
        case 'help':
          response = [{ type: 'info', text: t('cli.cmd_help') }];
          break;
        case 'analyze_core':
          response = [
            { type: 'human', text: `[CORE_01_BIOLOGICAL]: ${t('cli.cmd_analyze_human')}` },
            { type: 'ai', text: `[CORE_02_SYNTHETIC]: ${t('cli.cmd_analyze_sys')}` }
          ];
          break;
        case 'status':
          response = [{ type: 'info', text: t('cli.cmd_status') }];
          break;
        case 'execute_contact':
          response = [{ type: 'info', text: t('cli.cmd_contact') }];
          setTimeout(() => {
             navigate('/contact');
             setIsOpen(false);
          }, 1000);
          break;
        case 'protocol 66':
        case 'override':
          if (typeof window !== 'undefined') {
            const audio = new Audio('data:audio/x-wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'); // Optional placeholder
            window.dispatchEvent(new CustomEvent('trigger_alarm'));
          }
          response = [
            { type: 'error', text: '[CRITICAL WARNING]: PROTOCOL 66 INITIATED.' },
            { type: 'error', text: '[SYS_OVERRIDE]: GLOBAL COLOR METRICS CORRUPTED.' }
          ];
          break;
        case 'clear':
          setHistory([]);
          return;
        default:
          response = [{ type: 'error', text: t('cli.error_not_found') }];
      }
      setHistory(prev => [...prev, ...response]);
    }, 300);
    
    setHistory(newHistory);
  };

  const getOutputColor = (type) => {
    switch(type) {
      case 'input': return 'text-white';
      case 'sys': return 'text-emerald-400';
      case 'info': return 'text-cyan-400';
      case 'human': return 'text-emerald-400 font-bold';
      case 'ai': return 'text-cyan-400 font-bold';
      case 'error': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-black/80 border border-emerald-500/50 text-emerald-400 px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-emerald-500/20 hover:border-emerald-400 transition-all flex items-center shadow-[0_0_15px_rgba(16,185,129,0.3)] backdrop-blur-md group"
          >
            <Terminal className="w-4 h-4 mr-2 group-hover:animate-pulse" />
            [{t('cli.btn_open')}]
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1, height: isMinimized ? 'auto' : '400px' }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full md:w-[450px] bg-black/95 border border-white/20 font-mono shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-2 bg-white/10 border-b border-white/20 select-none">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] text-emerald-400 tracking-widest uppercase">
                  SYMBIOSIS_CLI v1.0
                </span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <button onClick={() => setIsMinimized(!isMinimized)} className="hover:text-white transition-colors">
                  {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:text-red-400 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {!isMinimized && (
              <>
                <div className="flex-grow p-4 overflow-y-auto space-y-2 relative text-xs md:text-sm custom-scrollbar">
                  {/* Scanline overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-0"></div>
                  
                  <div className="relative z-10 flex flex-col space-y-2">
                    {history.map((line, i) => (
                      <div key={i} className={`${getOutputColor(line.type)} flex flex-col`}>
                        {line.type === 'human' && <div className="w-1/2 h-px bg-emerald-400/30 mb-1"></div>}
                        {line.type === 'ai' && <div className="w-1/2 h-px bg-cyan-400/30 mb-1 self-end"></div>}
                        
                        <span style={{ whiteSpace: 'pre-wrap' }}>{line.text}</span>
                        
                        {line.type === 'human' && <div className="w-1/2 h-px bg-emerald-400/30 mt-1"></div>}
                        {line.type === 'ai' && <div className="w-1/2 h-px bg-cyan-400/30 mt-1 self-end"></div>}
                      </div>
                    ))}
                    <div ref={outputEndRef} />
                  </div>
                </div>

                {/* Input */}
                <form onSubmit={handleCommand} className="p-2 border-t border-white/10 bg-black flex items-center">
                  <span className="text-emerald-400 text-xs md:text-sm mr-2 select-none">
                    bio_ai_bridge@manuel:~$
                  </span>
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="flex-grow bg-transparent border-none outline-none text-white text-xs md:text-sm caret-emerald-400"
                    autoFocus
                    autoComplete="off"
                    spellCheck="false"
                  />
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SymbiosisCLI;
