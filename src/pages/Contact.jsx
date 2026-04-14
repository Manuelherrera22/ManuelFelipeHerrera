import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useToast } from '@/components/ui/use-toast';
import { Terminal, Send, CheckCircle, AlertCircle } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';

const Contact = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeInput, setActiveInput] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      localStorage.setItem('contactMessages', JSON.stringify([...existingMessages, formData]));
      
      toast({
        title: (<div className="flex items-center text-xs font-mono tracking-widest uppercase"><CheckCircle className="mr-2 h-4 w-4 text-emerald-400" /> [PACKET_DELIVERED]</div>) ,
        description: <span className="font-mono text-xs text-muted-foreground uppercase">{t('contact.toast_success_desc')}</span>,
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast({
        title: (<div className="flex items-center text-xs font-mono tracking-widest uppercase"><AlertCircle className="mr-2 h-4 w-4 text-red-500" /> [TRANSMIT_FAILED]</div>),
        description: <span className="font-mono text-xs text-muted-foreground uppercase">{t('contact.toast_error_desc')}</span>,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const directLinks = [
    { nameKey: "contact.link_linkedin", href: "https://www.linkedin.com/in/manuel-felipe-herrera-florez-379779171/", port: "PORT_01", status: "OPEN" },
    { nameKey: "contact.link_instagram", href: "https://www.instagram.com/manuel_felipe_herrera/", port: "PORT_02", status: "OPEN" },
    { nameKey: "contact.link_email", href: "mailto:mfherreraflorez@gmail.com", port: "PORT_03", status: "OPEN" },
  ];
  
  const executableLinks = [
    { nameKey: "contact.button_schedule_call", href: "https://calendly.com/mfherreraflorez/30min", exe: "./init_sched.sh" },
    { nameKey: "contact.button_download_cv", href: "/cv-manuel-herrera-florez.pdf", download: true, exe: "./fetch_cv.bin" },
  ];

  return (
    <PageWrapper>
      <div className="section-padding font-mono">
        <motion.div 
          className="max-w-5xl mx-auto mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-sm border border-amber-500/20 bg-amber-500/5 backdrop-blur-md mb-6">
            <Terminal className="w-4 h-4 text-amber-400 mr-2" />
            <span className="text-xs md:text-sm tracking-[0.2em] text-amber-400 uppercase">
              // OPEN_PORT_PROTOCOL
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-widest uppercase mb-4">
            [{t('contact.title')}]
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl border-l-[3px] border-amber-500/50 pl-4 py-2 lowercase tracking-wide">
            // {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start max-w-5xl mx-auto">
          {/* Terminal Form */}
          <motion.div
            className="lg:col-span-3 h-full"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-black/80 border border-white/10 relative overflow-hidden h-full flex flex-col font-mono text-sm shadow-[0_0_20px_rgba(0,0,0,0.5)]">
               
              {/* Terminal Header */}
              <div className="flex items-center px-4 py-2 bg-white/5 border-b border-white/10">
                 <div className="flex space-x-2 mr-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                 </div>
                 <span className="text-xs text-muted-foreground/60 tracking-[0.2em]">root@mfh_sys:~# transmit_packet</span>
              </div>

              {/* Form Body */}
              <div className="p-6 md:p-8 flex-grow relative z-10 space-y-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name Input */}
                  <div className="relative group">
                    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0">
                      <label htmlFor="name" className="text-xs md:text-sm text-foreground/70 tracking-[0.2em] w-full md:w-1/3 flex items-center">
                        <span className="text-amber-400 mr-2">&gt;</span> IDENTIFIER:
                      </label>
                      <div className="relative w-full md:w-2/3 border-b border-white/20 group-hover:border-amber-400/50 focus-within:border-amber-400 transition-colors">
                        <input 
                          type="text" name="name" id="name" value={formData.name} onChange={handleChange} required 
                          onFocus={() => setActiveInput('name')} onBlur={() => setActiveInput(null)}
                          className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/30 py-1"
                          placeholder="[ ENTER_STRING ]"
                        />
                        {activeInput === 'name' && <div className="absolute right-0 bottom-1 w-2 h-4 bg-amber-400 animate-pulse"></div>}
                      </div>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="relative group">
                    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0">
                      <label htmlFor="email" className="text-xs md:text-sm text-foreground/70 tracking-[0.2em] w-full md:w-1/3 flex items-center">
                        <span className="text-amber-400 mr-2">&gt;</span> RETURN_ADDR:
                      </label>
                      <div className="relative w-full md:w-2/3 border-b border-white/20 group-hover:border-amber-400/50 focus-within:border-amber-400 transition-colors">
                        <input 
                          type="email" name="email" id="email" value={formData.email} onChange={handleChange} required 
                          onFocus={() => setActiveInput('email')} onBlur={() => setActiveInput(null)}
                          className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/30 py-1"
                          placeholder="[ ENTER_SMTP_RELAY ]"
                        />
                        {activeInput === 'email' && <div className="absolute right-0 bottom-1 w-2 h-4 bg-amber-400 animate-pulse"></div>}
                      </div>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="relative group">
                    <div className="flex flex-col space-y-2">
                       <label htmlFor="message" className="text-xs md:text-sm text-foreground/70 tracking-[0.2em] flex items-center">
                        <span className="text-amber-400 mr-2">&gt;</span> PAYLOAD_DATA:
                      </label>
                      <div className="relative w-full border border-white/10 border-t-0 border-l-[3px] border-l-white/20 group-hover:border-l-amber-400/50 focus-within:border-l-amber-400 bg-white/5 p-3 transition-colors h-32">
                        <textarea 
                          name="message" id="message" value={formData.message} onChange={handleChange} required 
                          onFocus={() => setActiveInput('message')} onBlur={() => setActiveInput(null)}
                          className="w-full h-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/30 resize-none text-xs md:text-sm leading-relaxed"
                          placeholder="[ WRITE_BUFFER... ]"
                        />
                        {activeInput === 'message' && <div className="absolute right-3 bottom-3 w-2 h-4 bg-amber-400 animate-pulse"></div>}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 flex justify-end">
                    <button 
                      type="submit" disabled={isSubmitting}
                      className="group relative px-6 py-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:border-amber-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-400"></div>
                      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-400"></div>
                      
                      <div className="flex items-center space-x-2 tracking-[0.2em] text-xs font-bold uppercase">
                        {isSubmitting ? (
                          <>
                            <span className="w-1.5 h-1.5 bg-amber-400 animate-ping rounded-full inline-block mr-2"></span>
                            <span>[ TRANSMITTING... ]</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                            <span>[ EXECUTE_TRANSMISSION ]</span>
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Direct Connections Sidebar */}
          <motion.div
            className="lg:col-span-2 space-y-6 flex flex-col h-full"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Open Ports */}
            <div className="bg-black/60 border border-white/5 p-6 shadow-xl relative group overflow-hidden">
               {/* Scanline */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-0 mix-blend-overlay"></div>
               
               <h3 className="text-xs text-muted-foreground/50 tracking-[0.3em] uppercase mb-6 border-b border-white/10 pb-2 relative z-10 flex justify-between items-end">
                  <span>// ACTIVE_PORTS</span>
                  <span className="text-[9px] text-emerald-400/80">LISTENING</span>
               </h3>
               
               <div className="space-y-4 relative z-10">
                 {directLinks.map((link) => (
                    <a key={link.nameKey} href={link.href} target="_blank" rel="noopener noreferrer" className="block group/link">
                      <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 group-hover/link:border-emerald-400/30 group-hover/link:bg-emerald-400/5 transition-all">
                        <div className="flex flex-col">
                           <span className="text-[10px] text-emerald-400/70 mb-1">{link.port} : {link.status}</span>
                           <span className="text-sm font-bold text-foreground group-hover/link:text-emerald-400 tracking-widest uppercase transition-colors">
                             {t(link.nameKey)}
                           </span>
                        </div>
                        <span className="text-emerald-400 opacity-0 group-hover/link:opacity-100 transition-opacity">&gt;&gt;</span>
                      </div>
                    </a>
                 ))}
               </div>
            </div>

            {/* Executables */}
            <div className="bg-black/60 border border-white/5 p-6 shadow-xl relative top-auto lg:mt-auto">
               <h3 className="text-xs text-muted-foreground/50 tracking-[0.3em] uppercase mb-6 border-b border-white/10 pb-2 relative z-10 flex justify-between items-end">
                  <span>// SYSTEM_CALLS</span>
               </h3>
               
               <div className="space-y-4 relative z-10">
                  {executableLinks.map((btn) => (
                    btn.download ? (
                      <a key={btn.nameKey} href={btn.href} download={btn.download} className="block group/btn">
                        <div className="w-full flex items-center justify-between p-3 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400/50 transition-all cursor-pointer">
                           <span className="text-xs font-bold text-cyan-400 tracking-widest">{btn.exe}</span>
                           <span className="text-[10px] text-muted-foreground group-hover/btn:text-cyan-400 uppercase tracking-widest hidden md:block">[{t(btn.nameKey)}]</span>
                        </div>
                      </a>
                    ) : (
                       <a key={btn.nameKey} href={btn.href} target="_blank" rel="noopener noreferrer" className="block group/btn">
                        <div className="w-full flex items-center justify-between p-3 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400/50 transition-all cursor-pointer">
                           <span className="text-xs font-bold text-cyan-400 tracking-widest">{btn.exe}</span>
                           <span className="text-[10px] text-muted-foreground group-hover/btn:text-cyan-400 uppercase tracking-widest hidden md:block">[{t(btn.nameKey)}]</span>
                        </div>
                      </a>
                    )
                  ))}
               </div>
            </div>

          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Contact;