import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Linkedin, Instagram, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import LanguageSwitcher from '@/components/LanguageSwitcher';

import Home from '@/pages/Home';
import About from '@/pages/About';
import Projects from '@/pages/Projects';
import Portfolio from '@/pages/Portfolio';
import Manifesto from '@/pages/Manifesto';
import Contact from '@/pages/Contact';

import SymbiosisCLI from '@/components/SymbiosisCLI';
import BootSequence from '@/components/BootSequence';

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen w-screen bg-background font-mono text-primary text-xs uppercase tracking-[0.3em]">
    <span className="animate-pulse">Loading_System_Dependencies_</span>
  </div>
);

const App = () => {
  const { i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(true);
  const [alarmMode, setAlarmMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(() => {
    return !sessionStorage.getItem('hasBooted');
  });

  const handleBootComplete = () => {
    sessionStorage.setItem('hasBooted', 'true');
    setIsBooting(false);
  };

  useEffect(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDarkMode);

    const triggerAlarm = () => {
      setAlarmMode(true);
      document.body.classList.add('alarm-mode');
    };

    window.addEventListener('trigger_alarm', triggerAlarm);
    return () => window.removeEventListener('trigger_alarm', triggerAlarm);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('color-scheme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('color-scheme', 'light');
    }
    document.documentElement.lang = i18n.language;
  }, [darkMode, i18n.language]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <>
      <AnimatePresence>
        {alarmMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[99999] pointer-events-none mix-blend-difference bg-red-600/20"
          >
            {/* Blinking overlay effect */}
            <motion.div 
              className="absolute inset-0 bg-red-600/30"
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Massive text */}
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500 font-mono text-5xl md:text-[8rem] font-black opacity-30 select-none text-center whitespace-nowrap leading-none tracking-tighter"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              [ PROTOCOL 66 ]<br/>OVERRIDE
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isBooting && <BootSequence onComplete={handleBootComplete} />}
      <div className={isBooting ? "h-screen overflow-hidden opacity-0 pointer-events-none" : "opacity-100 transition-opacity duration-1000 ease-in-out"}>
        <Router>
          <Suspense fallback={<LoadingFallback />}>
            <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col font-sans">
              <TelemetryBackground />
              <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
              <MainContent />
              <Footer />
              <SymbiosisCLI />
              <Toaster />
            </div>
          </Suspense>
        </Router>
      </div>
    </>
  );
};

const Header = ({ darkMode, toggleDarkMode, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const { t } = useTranslation();
  const location = useLocation();

  const navLinks = [
    { to: "/", sysKey: "nav.home", cmd: "CORE" },
    { to: "/about", sysKey: "nav.about", cmd: "INFO" },
    { to: "/projects", sysKey: "nav.projects", cmd: "EXEC" },
    { to: "/portfolio", sysKey: "nav.portfolio", cmd: "RNDR" },
    { to: "/manifesto", sysKey: "nav.manifesto", cmd: "LOGIC" },
    { to: "/contact", sysKey: "nav.contact", cmd: "PORT" },
  ];

  const NavLinkItem = ({ to, sysKey, cmd, onClick }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        onClick={onClick}
        className={`group flex items-center px-4 py-2 text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] transition-all duration-300
                    ${isActive 
                      ? 'text-cyan-400 bg-cyan-400/10 border-l-2 border-cyan-400 shadow-[inset_2px_0_10px_rgba(34,211,238,0.2)]' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border-l-2 border-transparent'
                    }`}
      >
        <span className={`mr-2 hidden md:inline-block opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all ${isActive ? 'opacity-100 ml-0 text-cyan-400' : ''}`}>&gt;</span>
        /[{cmd}] {t(sysKey)}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 dark:border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center group">
            <motion.div 
              className="flex items-center justify-center border border-primary/30 bg-primary/5 px-3 py-1 backdrop-blur-sm"
              whileHover={{ backgroundColor: "rgba(59,130,246,0.15)" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-2"></div>
              <span className="text-xs md:text-sm font-mono tracking-widest text-primary font-bold uppercase">
                [MH.OS_V2]
              </span>
            </motion.div>
          </Link>
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map(link => <NavLinkItem key={link.to} {...link} />)}
             <div className="mx-2 h-6 w-px bg-white/10"></div>
             <LanguageSwitcher />
          </nav>
          <div className="flex items-center lg:hidden">
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label="Toggle dark mode" className="text-muted-foreground hover:text-foreground ml-1 font-mono">
              {darkMode ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-primary" />}
            </Button>
            <div className="ml-1">
               <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu" className="text-muted-foreground hover:text-foreground">
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex items-center">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label="Toggle dark mode" className="text-muted-foreground hover:text-cyan-400 transition-all font-mono">
              {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-primary" />}
            </Button>
          </div>
        </div>
      </div>
      <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-primary/20 overflow-hidden"
        >
          <nav className="flex flex-col space-y-1 px-4 pt-4 pb-6">
            {navLinks.map(link => <NavLinkItem key={link.to} {...link} onClick={() => setIsMobileMenuOpen(false)} />)}
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}

const MainContent = () => {
  const location = useLocation();
  return (
    <main className="pt-24 flex-grow relative z-10 w-full mb-12">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
    </main>
  );
}

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="relative z-10 py-6 text-center text-muted-foreground/40 border-t border-white/5 mt-auto font-mono text-[10px] md:text-xs tracking-[0.15em] uppercase">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
        <p className="mt-2 text-primary/30">SYSTEM_UPTIME_OK // NO_ERRORS</p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="https://www.linkedin.com/in/manuel-felipe-herrera-florez-379779171/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors"><Linkedin className="h-4 w-4" /></a>
          <a href="https://www.instagram.com/manuel_felipe_herrera/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}

const TelemetryBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute top-0 right-0 w-[1px] h-[100%] bg-white/5"></div>
      <div className="absolute top-0 right-[10%] w-[1px] h-[100%] bg-primary/10"></div>
      <div className="absolute top-0 left-[10%] w-[1px] h-[100%] bg-cyan-400/5"></div>
      <div className="absolute top-[20%] left-0 w-[100%] h-[1px] bg-white/5"></div>
      <div className="absolute top-[80%] left-0 w-[100%] h-[1px] bg-primary/5"></div>
      
      {/* Sleek radial gradient for the background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-background to-background dark:from-primary/5 dark:via-background dark:to-background mix-blend-screen bg-fixed"></div>
    </div>
  );
};

export default App;