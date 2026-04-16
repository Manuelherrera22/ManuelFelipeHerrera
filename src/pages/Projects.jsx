import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import PageWrapper from '@/components/PageWrapper';

const Projects = () => {
  const { t } = useTranslation();
  const projectsData = [
    { nameKey: "projects.nexozero_name", descriptionKey: "projects.nexozero_desc", roleKey: "projects.nexozero_role", sysId: "0xNEXO", status: "ONLINE" },
    { nameKey: "projects.proplab_name", descriptionKey: "projects.proplab_desc", roleKey: "projects.proplab_role", sysId: "0xPROP", status: "STABLE" },
    { nameKey: "projects.tabiji_name", descriptionKey: "projects.tabiji_desc", roleKey: "projects.tabiji_role", sysId: "0xTABI", status: "SCALING" },
    { nameKey: "projects.growthstars_name", descriptionKey: "projects.growthstars_desc", roleKey: "projects.growthstars_role", sysId: "0xSTAR", status: "DEPLOYED" },
    { nameKey: "projects.botfx_name", descriptionKey: "projects.botfx_desc", roleKey: "projects.botfx_role", sysId: "0xBTFX", status: "EXECUTING" },
    { nameKey: "projects.kary_name", descriptionKey: "projects.kary_desc", roleKey: "projects.kary_role", sysId: "0xKARY", status: "ONLINE" },
    { nameKey: "projects.hooklabs_name", descriptionKey: "projects.hooklabs_desc", roleKey: "projects.hooklabs_role", sysId: "0xHOOK", status: "STABLE" },
    { nameKey: "projects.exodus_name", descriptionKey: "projects.exodus_desc", roleKey: "projects.exodus_role", sysId: "0xEXDS", status: "ONLINE" },
    { nameKey: "projects.orbis_name", descriptionKey: "projects.orbis_desc", roleKey: "projects.orbis_role", sysId: "0xORBS", status: "DEPLOYED" },
  ];
  
  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: "easeOut" 
      }
    })
  };

  return (
    <PageWrapper>
      <div className="section-padding font-mono">
        <motion.div 
          className="max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-sm border border-cyan-400/20 bg-cyan-400/5 backdrop-blur-md mb-6">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse mr-3"></div>
            <span className="text-xs md:text-sm tracking-[0.2em] text-cyan-400 uppercase">
              // TELEMETRY_FEED
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-widest uppercase">
            [{t('projects.title')}]
          </h1>
        </motion.div>

        <div className="flex flex-col space-y-3 mt-8 w-full max-w-6xl mx-auto text-sm">
          {/* Header Row */}
          <div className="flex items-center justify-between text-muted-foreground/60 border-b border-white/10 pb-2 mb-4 px-2 md:px-6 text-[10px] md:text-xs tracking-[0.2em] uppercase">
            <span className="w-2/5 md:w-1/4">SYS_ID // PROCESS</span>
            <span className="hidden md:block w-2/4">ROUTINE_DESC</span>
            <span className="w-3/5 md:w-1/4 text-right">STATUS</span>
          </div>

          {/* Data Rows */}
          {projectsData.map((project, index) => (
            <motion.div
              key={project.nameKey}
              custom={index}
              variants={rowVariants}
              initial="hidden"
              animate="visible"
              className="group flex flex-col md:flex-row md:items-center justify-between p-4 md:p-6 bg-white/5 hover:bg-cyan-400/5 hover:border-cyan-400/50 border border-white/5 border-l-2 border-l-transparent transition-all duration-300 shadow-sm hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] relative overflow-hidden"
            >
              {/* Animated background bar on hover */}
              <div className="absolute top-0 bottom-0 left-0 w-0 bg-cyan-400/5 group-hover:w-full transition-all duration-700 ease-[0.16,1,0.3,1] z-0"></div>
              
              <div className="relative z-10 w-full md:w-1/4 flex flex-col space-y-1">
                <span className="text-xs text-muted-foreground tracking-[0.15em] mb-1">{project.sysId}</span>
                <div className="flex items-center space-x-3">
                  <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold">&gt;</span>
                  <span className="font-bold text-foreground text-lg md:text-xl uppercase tracking-widest">{t(project.nameKey)}</span>
                </div>
              </div>
              
              <div className="relative z-10 hidden md:block w-2/4 pr-8 text-muted-foreground/70 leading-relaxed text-xs tracking-wide">
                {t(project.descriptionKey)}
              </div>
              
              <div className="relative z-10 w-full md:w-1/4 mt-4 md:mt-0 flex items-center justify-between md:flex-col md:items-end md:justify-center">
                <div className="flex items-center space-x-2 md:mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/70"></div>
                  <span className="text-[10px] text-emerald-400/70 tracking-widest uppercase">{project.status}</span>
                </div>
              </div>

              {/* Mobile Description (only visible on small screens) */}
              <div className="relative z-10 block md:hidden w-full mt-4 text-muted-foreground/70 leading-relaxed text-[11px] tracking-wide border-t border-white/5 pt-3">
                {t(project.descriptionKey)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default Projects;