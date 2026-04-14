import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Cpu } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const BlueprintModal = ({ isOpen, onClose, data }) => {
  const { t } = useTranslation();

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl font-mono overflow-y-auto"
          onClick={onClose}
        >
          {/* Scanline overlay for the whole modal */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-0"></div>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-5xl bg-black/90 border border-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.15)] relative z-10 my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-3 bg-indigo-500/10 border-b border-indigo-500/30">
               <div className="flex items-center space-x-3">
                 <Cpu className="w-5 h-5 text-indigo-400" />
                 <span className="text-xs md:text-sm text-indigo-400 tracking-[0.2em] font-bold uppercase">
                   SYS.BLUEPRINT // {data.targetId}
                 </span>
               </div>
               <button 
                 onClick={onClose}
                 className="text-muted-foreground hover:text-red-400 transition-colors p-1"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Modal Body - 2 Columns */}
            <div className="grid lg:grid-cols-2 gap-0">
              
              {/* Left Col - Image / Visual Blueprint */}
              <div className="relative h-[300px] lg:h-auto border-b lg:border-b-0 lg:border-r border-indigo-500/30 overflow-hidden group bg-black/50">
                <div className="absolute top-4 left-4 z-10 flex flex-col space-y-1">
                   <div className="text-[10px] text-indigo-400 font-bold bg-black/60 px-2 border border-indigo-500/30 uppercase tracking-widest backdrop-blur-sm inline-block w-max">
                     TARGET_IMG: VALID
                   </div>
                   <div className="text-[10px] text-foreground bg-black/60 px-2 border border-white/10 uppercase tracking-widest backdrop-blur-sm inline-block w-max">
                     RESOLUTION: 4K_NATIVE
                   </div>
                </div>

                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-500/50 m-4 z-10 transition-all group-hover:scale-110"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-500/50 m-4 z-10 transition-all group-hover:scale-110"></div>

                <img 
                  src={data.image} 
                  alt="Architecture Visualization" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-90 transition-all duration-700" 
                />
              </div>

              {/* Right Col - Telemetry / Code Facts */}
              <div className="p-6 md:p-8 flex flex-col justify-center space-y-8 bg-black/60">
                
                {/* Title & Category */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-widest uppercase mb-2">
                     [{t(data.titleKey)}]
                  </h2>
                  <div className="text-xs text-muted-foreground/60 tracking-[0.2em] flex items-center space-x-4">
                     <span>TYPE: {data.category}</span>
                     <span>STATUS: DEPLOYED</span>
                  </div>
                </div>

                {/* System Stack */}
                <div>
                   <p className="text-[10px] text-indigo-400 font-bold tracking-[0.3em] uppercase mb-4 border-b border-white/10 pb-2">
                     // SYSTEM_STACK
                   </p>
                   <div className="flex flex-wrap gap-2">
                     {data.systemStack.map((tech, i) => (
                       <span key={i} className="text-xs text-foreground bg-white/5 border border-white/10 px-3 py-1 uppercase tracking-widest hover:border-indigo-400/50 transition-colors cursor-default">
                         {tech}
                       </span>
                     ))}
                   </div>
                </div>

                {/* Core Logic Loop */}
                <div>
                   <p className="text-[10px] text-emerald-400 font-bold tracking-[0.3em] uppercase mb-4 border-b border-white/10 pb-2">
                     // CORE_LOGIC_LOOP
                   </p>
                   <div className="bg-black/80 border-l-2 border-emerald-400 p-4 font-mono text-xs md:text-sm text-emerald-400/80 leading-relaxed overflow-x-auto">
                     <code>{data.coreLoop}</code>
                   </div>
                </div>

                {/* Live Port Action */}
                <div className="pt-4">
                   {data.livePort && data.livePort !== "[PENDING_DEPLOYMENT]" ? (
                     <a 
                       href={data.livePort} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="group inline-flex items-center justify-center w-full bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:border-indigo-400 transition-all duration-300 py-4 px-6 relative"
                     >
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-indigo-400"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-indigo-400"></div>
                        
                        <ExternalLink className="w-4 h-4 mr-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase">ACCESS_LIVE_PORT</span>
                     </a>
                   ) : (
                     <div className="w-full bg-red-500/5 border border-red-500/20 text-red-500/50 py-4 px-6 text-center">
                       <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase">[ACCESS_DENIED // PORT_CLOSED]</span>
                     </div>
                   )}
                </div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlueprintModal;
