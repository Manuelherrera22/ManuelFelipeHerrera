import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Terminal } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';

const TerminalText = ({ text, delay = 0 }) => {
  const [displayed, setDisplayed] = useState('');
  
  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.substring(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <span>{displayed}<span className="animate-pulse opacity-80 text-cyan-400">_</span></span>;
};

const SectionWrapper = ({ children, className }) => (
  <div className={`mb-16 md:mb-24 ${className}`}>{children}</div>
);

const About = () => {
  const { t } = useTranslation();

  const keyData = [
    { module: "MOD_01", hex: "0xFE12", textKey: "about.highlight1" },
    { module: "MOD_02", hex: "0xA3B9", textKey: "about.highlight2" },
    { module: "MOD_03", hex: "0xC44D", textKey: "about.highlight3" },
  ];

  const timelineEvents = [
    { year: "2017", status: "BOOT", eventKey: "about.event2017" },
    { year: "2020", status: "RUNTIME", eventKey: "about.event2020" },
    { year: "2022", status: "SCALE", eventKey: "about.event2022" },
    { year: "2024", status: "UPGRADE", eventKey: "about.event2024" },
    { year: "2025", status: "DEPLOYED", eventKey: "about.event2025" },
    { year: "2026", status: "CURRENT", eventKey: "about.event2026" },
  ];

  return (
    <PageWrapper>
      <div className="section-padding max-w-6xl mx-auto font-mono">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-sm border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md mb-6">
            <Terminal className="w-4 h-4 text-emerald-400 mr-2" />
            <span className="text-xs md:text-sm tracking-[0.2em] text-emerald-400 uppercase">
              // SYSTEM.INFO_QUERY
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-widest uppercase">
            [{t('about.title')}]
          </h1>
        </motion.div>

        {/* Profile & Core Description */}
        <SectionWrapper>
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            <motion.div 
              className="lg:col-span-1 flex flex-col h-full"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative aspect-[3/4] lg:h-full bg-white/5 border border-white/10 group overflow-hidden">
                <div className="absolute top-2 left-2 z-10 font-bold text-[10px] text-cyan-400 tracking-widest bg-black/60 px-2 border border-cyan-400/20">
                  VISUAL_ASSET: VALID
                </div>
                {/* Image */}
                <img 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-[0.16,1,0.3,1] mix-blend-luminosity group-hover:mix-blend-normal" 
                  alt={t('about.name')}
                  src="/avatars/manuel_felipe.png" 
                />
                {/* HUD Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-10"></div>
                <div className="absolute bottom-0 w-full bg-black/80 p-4 border-t border-emerald-400/30 backdrop-blur-md">
                   <p className="text-xs text-emerald-400 font-bold tracking-[0.2em] uppercase mb-1">IDENTIFIER:</p>
                   <p className="text-sm font-bold text-white tracking-widest">{t('about.name')}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:col-span-2 flex flex-col h-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="bg-white/5 p-6 md:p-10 h-full flex flex-col border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-white/10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-white/10"></div>
                
                <h2 className="text-xs text-muted-foreground tracking-[0.3em] uppercase mb-6 border-b border-white/10 pb-2">
                  // SYMBIOTIC_ARCHITECTURE_LOG
                </h2>
                
                <div className="flex-grow flex flex-col justify-center space-y-6">
                  <p className="text-sm md:text-base leading-relaxed text-muted-foreground/80 lowercase tracking-wide">
                    <TerminalText text={t('about.description')} delay={500} />
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                     <div className="border border-emerald-400/20 bg-emerald-400/5 p-4 group hover:border-emerald-400/50 transition-colors">
                        <p className="text-[10px] text-emerald-400 font-bold tracking-[0.2em] mb-2 border-b border-emerald-400/20 pb-1">{t('about.core_01_title')}</p>
                        <p className="text-xs text-muted-foreground/90 leading-relaxed uppercase">{t('about.core_01_desc')}</p>
                     </div>
                     <div className="border border-cyan-400/20 bg-cyan-400/5 p-4 group hover:border-cyan-400/50 transition-colors">
                        <p className="text-[10px] text-cyan-400 font-bold tracking-[0.2em] mb-2 border-b border-cyan-400/20 pb-1">{t('about.core_02_title')}</p>
                        <p className="text-xs text-muted-foreground/90 leading-relaxed uppercase">{t('about.core_02_desc')}</p>
                     </div>
                  </div>

                  <blockquote className="border-l-2 border-amber-400 pl-4 py-2 mt-8">
                    <p className="text-sm md:text-base italic font-bold text-foreground">
                      "{t('about.quote')}"
                    </p>
                    <p className="text-[10px] text-amber-400/60 mt-2 uppercase tracking-widest">-- SYS_SYMBIOSIS_OBJECTIVE</p>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        {/* Modules Loaded */}
        <SectionWrapper>
          <div className="mb-6 border-b border-white/10 pb-2">
             <h2 className="text-xs text-muted-foreground tracking-[0.3em] uppercase">
                // SYSTEM_MODULES_LOADED
             </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {keyData.map((item, index) => (
              <motion.div 
                key={index} 
                className="flex items-start space-x-4 p-5 bg-white/5 border border-white/5 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-300 group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-cyan-400/50 group-hover:text-cyan-400 transition-colors uppercase tracking-widest">{item.module}</span>
                  <div className="h-full w-px bg-cyan-400/20 group-hover:bg-cyan-400/50 mt-2 min-h-[40px]"></div>
                </div>
                <div className="flex-grow">
                  <p className="text-[10px] text-muted-foreground/50 mb-1">{item.hex}</p>
                  <p className="text-xs md:text-sm font-bold text-foreground group-hover:text-cyan-400 transition-colors leading-relaxed uppercase">{t(item.textKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* Execution Log */}
        <SectionWrapper>
          <div className="mb-10 text-center md:text-left border-b border-white/10 pb-2 flex items-center justify-between">
            <h2 className="text-xs text-muted-foreground tracking-[0.3em] uppercase">
                // FULL_EXECUTION_LOG
            </h2>
            <span className="text-[10px] text-emerald-400 animate-pulse">UPTIME: 99.99%</span>
          </div>

          <div className="relative max-w-4xl mx-auto md:ml-0 border-l border-white/10 pl-6 md:pl-10 space-y-12">
            {timelineEvents.map((item, index) => (
              <motion.div 
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Timeline node */}
                <div className="absolute -left-[1.65rem] md:-left-[2.7rem] top-1 w-2 h-2 rounded-none bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                
                <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
                  <div className="mb-2 md:mb-0 md:min-w-[120px]">
                    <p className="font-bold text-xl text-foreground tracking-widest">{item.year}</p>
                    <p className="text-[10px] text-emerald-400 tracking-[0.2em] uppercase mt-1">[{item.status}]</p>
                  </div>
                  
                  <div className="flex-grow">
                    <p className="text-xs md:text-sm text-muted-foreground/80 leading-relaxed tracking-wide">
                      {t(item.eventKey)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </PageWrapper>
  );
};

export default About;