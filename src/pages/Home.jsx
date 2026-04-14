import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageWrapper from '@/components/PageWrapper';

const TerminalText = ({ text }) => {
  const [displayed, setDisplayed] = useState('');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayed}<span className="animate-pulse opacity-80">_</span></span>;
};

const Home = () => {
  const { t } = useTranslation();
  
  const links = [
    { to: "/projects", labelKey: "home.button_projects", sysName: "SYS.PROJECTS_EXEC" },
    { to: "/portfolio", labelKey: "home.button_portfolio", sysName: "SYS.RENDER_PORTFOLIO" },
    { to: "/about", labelKey: "home.button_about", sysName: "SYS.CORE_MODULE" },
    { to: "/contact", labelKey: "home.button_contact", sysName: "SYS.HANDSHAKE" },
  ];

  return (
    <PageWrapper showBackButton={false}>
      {/* Ambient Grid / Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen opacity-100 dark:opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[150px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col justify-center min-h-[calc(100vh-8rem)] px-6 sm:px-12 lg:px-24 max-w-screen-2xl mx-auto font-sans">
        
        {/* System HUD */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="absolute top-2 right-6 md:top-8 md:right-12 flex flex-col items-end text-[10px] md:text-xs font-mono text-muted-foreground/50 space-y-1 tracking-widest uppercase"
        >
          <div className="flex items-center gap-2">STATUS: <span className="text-emerald-400 font-bold">ONLINE</span><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div></div>
          <div>RUNTIME: {new Date().toISOString().split('T')[0]}</div>
          <div>LATENCY: 12ms</div>
          <div>NEURAL_LINK: ACTIVE</div>
        </motion.div>

        <div className="max-w-5xl mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center mb-8 px-4 py-1.5 rounded-sm border border-primary/20 bg-primary/5 backdrop-blur-md"
          >
            <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-primary/80 uppercase">
              <TerminalText text="MANUEL_FELIPE_HERRERA.EXE" />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl sm:text-7xl lg:text-[7.5rem] font-extrabold tracking-tighter leading-[1.05] text-foreground mb-4">
              {t('home.title1')}
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-400 to-indigo-500">
                {t('home.title2')}
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="text-lg md:text-2xl text-muted-foreground/80 max-w-3xl mt-8 font-medium tracking-wide leading-relaxed"
          >
            {t('about.description').split('.')[0]}. {t('about.description').split('.')[1]}.
          </motion.p>
          
          <motion.div 
            className="mt-20 flex flex-col gap-6 md:gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.15, delayChildren: 1.2 }
              }
            }}
          >
            {links.map((link) => (
              <motion.div
                key={link.to}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                }}
              >
                <Link 
                  to={link.to} 
                  className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-2xl md:text-5xl font-extrabold text-foreground/30 hover:text-foreground transition-all duration-500"
                >
                  <span className="text-xs md:text-sm font-mono tracking-widest text-primary/40 group-hover:text-primary transition-colors duration-500 shrink-0">
                    [{link.sysName}]
                  </span>
                  <span className="relative inline-block w-fit">
                    {t(link.labelKey)}
                    <span className="absolute top-1/2 -translate-y-1/2 -left-4 w-min h-[3px] bg-cyan-400 opacity-0 group-hover:opacity-100 group-hover:w-[110%] transition-all duration-700 ease-[0.16,1,0.3,1] mix-blend-lighten shadow-[0_0_15px_rgba(34,211,238,0.8)] dark:mix-blend-screen pointer-events-none"></span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Home;