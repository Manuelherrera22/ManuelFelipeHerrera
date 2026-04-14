import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BootSequence = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [isFinishing, setIsFinishing] = useState(false);

  const scriptLines = [
    { text: "> [INIT] Booting SYSTEM_OS...", delay: 0 },
    { text: "> [OK] Authenticating Dual-Core Architecture...", delay: 600 },
    { text: "> [OK] Synchronization logic intact.", delay: 1200 },
    { text: "> [WARN] Unrecognized entity connection detected.", delay: 1800 },
    { text: "> [SYS] Enhancing visual parameters...", delay: 2500 },
    { text: "> [OK] Access Granted.", delay: 3200 },
    { text: "> [EXEC] LOADING BIOS AND BLUEPRINTS...", delay: 4000, style: "text-cyan-400 font-bold" },
  ];

  useEffect(() => {
    let timeouts = [];
    
    scriptLines.forEach((line) => {
      const t = setTimeout(() => {
        setLines(prev => [...prev, line]);
      }, line.delay);
      timeouts.push(t);
    });

    const totalTime = scriptLines[scriptLines.length - 1].delay + 800; // time before starting exit
    
    const exitTimeout = setTimeout(() => {
      setIsFinishing(true);
    }, totalTime);
    timeouts.push(exitTimeout);

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, totalTime + 500); // 500ms for the exit animation duration
    timeouts.push(completeTimeout);

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinishing && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col justify-end p-8 md:p-16 font-mono text-[10px] md:text-sm text-primary/80 uppercase tracking-widest overflow-hidden pointer-events-none"
        >
          {/* Scanlines / CRT Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
          
          <div className="mb-4 relative z-10 w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col justify-end">
            {lines.map((line, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.1 }}
                className={`mb-3 ${line.style || ''}`}
              >
                {line.text}
              </motion.div>
            ))}
            
            <div className="mt-2 flex items-center h-5">
              <span className="mr-2">&gt;</span>
              <motion.div 
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="w-3 h-4 bg-cyan-400 inline-block"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
