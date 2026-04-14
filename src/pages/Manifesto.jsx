import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Terminal } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';

const Manifesto = () => {
  const { t } = useTranslation();
  const manifestoSections = [
    { titleKey: "manifesto.section1_title", textKey: "manifesto.section1_text", id: "D-01", param: "EXECUTION_VELOCITY" },
    { titleKey: "manifesto.section2_title", textKey: "manifesto.section2_text", id: "D-02", param: "TEAM_SYNERGY" },
    { titleKey: "manifesto.section3_title", textKey: "manifesto.section3_text", id: "D-03", param: "GLOBAL_IMPACT" },
    { titleKey: "manifesto.section4_title", textKey: "manifesto.section4_text", id: "D-04", param: "PRECISION" },
    { titleKey: "manifesto.section5_title", textKey: "manifesto.section5_text", id: "D-05", param: "PHILOSOPHY" }
  ];

  return (
    <PageWrapper>
      <div className="section-padding font-mono">
        <motion.div 
          className="max-w-4xl mx-auto mb-16 md:mb-24"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-sm border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-6">
            <Terminal className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-xs md:text-sm tracking-[0.2em] text-purple-400 uppercase">
              // SYS.DIRECTIVES
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-widest uppercase mb-6">
            [{t('manifesto.title')}]
          </h1>
          <p className="text-sm md:text-base text-muted-foreground/80 lowercase tracking-wide max-w-2xl border-l-[3px] border-purple-500/50 pl-4 py-2">
            // {t('manifesto.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {manifestoSections.map((section, index) => (
            <motion.section 
              key={index} 
              className="relative p-6 md:p-8 bg-black/40 border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300 group overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-white/5 group-hover:bg-purple-500/80 transition-colors duration-300"></div>
              
              {/* Scanline overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-10 hidden group-hover:block mix-blend-overlay"></div>

              <div className="relative z-20 flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                {/* Protocol Header */}
                <div className="md:w-1/4 flex flex-col">
                  <span className="text-xs text-muted-foreground/50 tracking-[0.2em] uppercase mb-1">PROTO_{section.id}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-purple-400 animate-pulse hidden md:inline-block">&gt;</span>
                    <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">{section.param}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-3/4">
                  <h3 className="text-lg md:text-xl font-bold text-foreground tracking-widest uppercase mb-3">
                    {t(section.titleKey)}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground/80 leading-relaxed font-medium uppercase tracking-wide">
                    {t(section.textKey)}
                  </p>
                </div>
              </div>
            </motion.section>
          ))}
          
          <motion.div
            className="mt-12 p-4 text-center border border-white/5 bg-white/5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <span className="text-[10px] text-purple-500 tracking-[0.3em] uppercase bg-purple-500/10 px-4 py-2 border border-purple-500/20">
              SYS.DIRECTIVES.LOADED() :: TRUE
            </span>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Manifesto;