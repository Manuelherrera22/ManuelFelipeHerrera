import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Crosshair } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';
import BlueprintModal from '@/components/BlueprintModal';

const portfolioItemsData = [
  { 
    id: 1, typeKey: "portfolio.type_saas", titleKey: "portfolio.item_nexozero_title", 
    image: "/projects/nexozero.png", category: "SaaS", targetId: "TRGT-01",
    livePort: "https://www.nexo-zero.com",
    systemStack: ["React", "Stripe Connect", "Node.js", "PostgreSQL"],
    coreLoop: "if (payment.friction > 0) { optimize_flow(user); } else { execute(WhatsApp_Agent); }"
  },
  { 
    id: 2, typeKey: "portfolio.type_saas", titleKey: "portfolio.item_proplab_title", 
    image: "/projects/proplab.png", category: "SaaS", targetId: "TRGT-02",
    livePort: "https://proplabx.netlify.app/",
    systemStack: ["Next.js", "Supabase", "Mapbox", "OpenAI"],
    coreLoop: "while (leads.active) { ai_agent.process(lead); crm.update(status); }"
  },
  { 
    id: 3, typeKey: "portfolio.type_web", titleKey: "portfolio.item_tabiji_title", 
    image: "/projects/tabiji.png", category: "Web", targetId: "TRGT-03",
    livePort: "https://www.tabijihouse.com",
    systemStack: ["Next.js", "Framer Motion", "Mapbox", "TailwindCSS"],
    coreLoop: "map.on('render', () => { yield Akiya_Locations; enhance_ux(); })"
  },
  { 
    id: 4, typeKey: "portfolio.type_ai", titleKey: "portfolio.item_growthstars_title", 
    image: "/projects/growthstars.png", category: "IA", targetId: "TRGT-04",
    livePort: "https://growthstars.netlify.app",
    systemStack: ["React", "Spotify API", "LLM Chains", "Railway"],
    coreLoop: "data = spotify.fetch_metrics(); strategy = llm_agent.generate(data); execute(strategy);"
  },
  { 
    id: 5, typeKey: "portfolio.type_web", titleKey: "portfolio.item_botfx_title", 
    image: "/projects/botfx.png", category: "Web", targetId: "TRGT-05",
    livePort: "https://botfxai.netlify.app/",
    systemStack: ["Next.js", "Paddle", "Vercel", "Framer Motion"],
    coreLoop: "async def convert(traffic): freeze(ui); return sales(paddle);"
  },
  { 
    id: 6, typeKey: "portfolio.type_ai", titleKey: "portfolio.item_kary_title", 
    image: "/projects/kary.png", category: "IA", targetId: "TRGT-06",
    livePort: "https://www.karyeduca.com",
    systemStack: ["Python", "LangChain", "Vector DB", "FastAPI"],
    coreLoop: "while (human.is_busy) { agent.act_autonomously(); resolve(bottleneck); }"
  },
  { 
    id: 7, typeKey: "portfolio.type_saas", titleKey: "portfolio.item_hooklabs_title", 
    image: "/projects/hooklabs.png", category: "SaaS", targetId: "TRGT-07",
    livePort: "https://hooklabs.netlify.app/",
    systemStack: ["Docker", "Kubernetes", "AWS", "Microservices"],
    coreLoop: "class HookLabs { init_architecture() { return scalable_ecosystem; } }"
  },
  { 
    id: 8, typeKey: "portfolio.type_ai", titleKey: "portfolio.item_exodus_title", 
    image: "/projects/exodus.png", category: "IA", targetId: "TRGT-08",
    livePort: "https://exodusintelligent.com/",
    systemStack: ["React", "Supabase", "OpenAI", "LangChain"],
    coreLoop: "kai_coach.analyze(user_profile); return migration_roadmap(optimal_route);"
  },
  { 
    id: 9, typeKey: "portfolio.type_web", titleKey: "portfolio.item_orbis_title", 
    image: "/projects/orbis.png", category: "Web", targetId: "TRGT-09",
    livePort: "https://www.orbisrwa.com",
    systemStack: ["Next.js", "Solidity", "Web3.js", "Prediction Markets"],
    coreLoop: "tokenize(real_asset); validate(market); yield prediction_confidence(asset);"
  },
];

const categoriesConfig = [
  { key: "Todos", labelKey: "portfolio.filter_all" },
  { key: "General", labelKey: "portfolio.filter_general" },
  { key: "SaaS", labelKey: "portfolio.filter_saas" },
  { key: "IA", labelKey: "portfolio.filter_ai" },
  { key: "Web", labelKey: "portfolio.filter_web" },
];

const Portfolio = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems = filter === "Todos" 
    ? portfolioItemsData 
    : portfolioItemsData.filter(item => item.category === filter);
  
  const openBlueprint = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };
  
  const cardVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: "easeIn" } }
  };

  return (
    <PageWrapper>
      <div className="section-padding font-mono">
        <motion.div 
          className="max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-sm border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-md mb-6">
            <Crosshair className="w-4 h-4 text-indigo-400 mr-2 animate-spin-slow" />
            <span className="text-xs md:text-sm tracking-[0.2em] text-indigo-400 uppercase">
              // VISUAL_RENDER_TARGETS
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-widest uppercase">
            [{t('portfolio.title')}]
          </h1>
        </motion.div>

        {/* Tactical Filters */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12 max-w-6xl mx-auto border-b border-white/10 pb-4">
          <span className="text-xs text-muted-foreground/60 tracking-[0.2em] uppercase hidden sm:block">SELECT_MODULE:</span>
          {categoriesConfig.map(category => (
            <button
              key={category.key}
              onClick={() => setFilter(category.key)}
              className={`text-xs uppercase tracking-[0.15em] transition-all duration-300 relative py-1
                          ${filter === category.key 
                            ? 'text-indigo-400 font-bold' 
                            : 'text-muted-foreground hover:text-foreground'
                          }`}
            >
               {filter === category.key && <span className="absolute -left-3 top-1 text-indigo-400">&gt;</span>}
              [{t(category.labelKey)}]
              {filter === category.key && (
                <div className="absolute -bottom-4 left-0 w-full h-[2px] bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Data Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex h-full group" 
              >
                <div 
                  className="w-full relative flex flex-col bg-white/5 border border-white/10 hover:border-indigo-400/50 transition-all duration-500 overflow-hidden cursor-crosshair h-[350px]"
                  onClick={() => openBlueprint(item)}
                >
                  
                  {/* Cypernetic Bracketing */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-transparent group-hover:border-indigo-400 transition-colors z-20"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-transparent group-hover:border-indigo-400 transition-colors z-20"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-transparent group-hover:border-indigo-400 transition-colors z-20"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-transparent group-hover:border-indigo-400 transition-colors z-20"></div>
                  
                  {/* Image Container */}
                  <div className="relative h-[250px] w-full overflow-hidden bg-black/40">
                    <img 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-[0.16,1,0.3,1] mix-blend-luminosity group-hover:mix-blend-normal" 
                      alt={t(item.titleKey)}
                      src={item.image} 
                    />
                    {/* Scanline overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-10"></div>
                    
                    {/* Target Lock UI */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <Crosshair className="h-12 w-12 text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse" />
                      <span className="mt-2 text-[10px] text-indigo-400 font-bold bg-black/50 px-2 py-0.5 border border-indigo-400/30">LOCK_{item.targetId}</span>
                    </div>

                    <div className={`absolute top-2 left-2 z-10 text-[10px] bg-black/80 text-white font-bold px-2 py-1 uppercase tracking-widest border border-white/20`}>
                      TYPE: {t(item.typeKey)}
                    </div>
                  </div>
                  
                  {/* Text Data Container */}
                  <div className="p-4 flex flex-col justify-between flex-grow bg-black/40 border-t border-white/5 relative z-10">
                     <div className="text-[10px] text-muted-foreground/50 mb-1 flex items-center justify-between uppercase">
                       <span>TARGET_ID: {item.targetId}</span>
                       <span className="text-emerald-400">STATUS: MATCHED</span>
                     </div>
                     <h3 className="text-sm md:text-base font-bold text-foreground group-hover:text-indigo-400 transition-colors tracking-widest uppercase">{t(item.titleKey)}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredItems.length === 0 && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-xs text-red-500 mt-16 font-mono tracking-widest uppercase"
          >
            // WARNING: NO_DATA_FOUND FOR THIS CLASSIFICATION MODULE
          </motion.p>
        )}

        {/* The Blueprint Overlay */}
        <BlueprintModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          data={selectedProject} 
        />
      </div>
    </PageWrapper>
  );
};

export default Portfolio;