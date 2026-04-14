import React from 'react';
    import { motion } from 'framer-motion';
    import { useTranslation } from 'react-i18next';
    import { School, BookOpen, Users2, Star, CalendarCheck2 } from 'lucide-react';
    import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import PageWrapper from '@/components/PageWrapper';

    const Masterclasses = () => {
      const { t } = useTranslation();
      const events = [
        { year: "2025", titleKey: "masterclasses.event1_title", locationKey: "masterclasses.event1_location", icon: <School />, color: "primary", image: "Conferencia en un conservatorio de música", testimonialKey: "masterclasses.event1_testimonial" },
        { year: "2024", titleKey: "masterclasses.event2_title", locationKey: "masterclasses.event2_location", icon: <BookOpen />, color: "secondary", image: "Presentación en una universidad argentina", testimonialKey: "masterclasses.event2_testimonial" },
        { year: "2023", titleKey: "masterclasses.event3_title", locationKey: "masterclasses.event3_location", icon: <Users2 />, color: "primary", image: "Taller interactivo en una cámara de comercio", testimonialKey: "masterclasses.event3_testimonial" },
        { year: "2024–2025", titleKey: "masterclasses.event4_title", locationKey: "masterclasses.event4_location", icon: <Star />, color: "secondary", image: "Sesión de mentoría con un equipo de startup", testimonialKey: "masterclasses.event4_testimonial" },
      ];

      const cardVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: (i) => ({
          opacity: 1,
          y: 0,
          transition: {
            delay: i * 0.15,
            duration: 0.5,
            ease: "circOut"
          }
        })
      };

      return (
        <PageWrapper>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-primary dark:text-primary-foreground"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {t('masterclasses.title')}
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {events.map((event, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="flex" 
              >
                <Card className={`glass-card w-full flex flex-col group hover:shadow-2xl transition-all duration-300 border-2 border-border hover:border-${event.color} dark:hover:border-${event.color} overflow-hidden`}>
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                      alt={t(event.titleKey)}
                     src="https://images.unsplash.com/photo-1697256200022-f61abccad430" />
                    <div className={`absolute top-4 right-4 px-3 py-1.5 text-xs font-semibold text-background bg-${event.color} rounded-full shadow-lg`}>{event.year}</div>
                  </div>
                  <CardHeader className="p-6">
                    <div className={`inline-block p-3 rounded-full bg-${event.color}/10 dark:bg-${event.color}/20 text-${event.color} mb-3 self-start group-hover:scale-110 transition-transform duration-300`}>
                      {React.cloneElement(event.icon, {className: "h-8 w-8"})}
                    </div>
                    <CardTitle className={`text-xl font-semibold text-primary dark:text-primary-foreground`}>{t(event.titleKey)}</CardTitle>
                    <CardDescription className="text-sm text-foreground/70 pt-1">{t(event.locationKey)}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 flex-grow">
                    {event.testimonialKey && (
                      <blockquote className="mt-2 border-l-4 border-secondary pl-4 py-3 bg-secondary/5 dark:bg-secondary/10 rounded-r-md">
                        <p className="text-sm italic text-foreground/80">"{t(event.testimonialKey)}"</p>
                      </blockquote>
                    )}
                  </CardContent>
                  <CardFooter className="p-6 pt-2 mt-auto">
                     <Button variant="link" className={`text-${event.color} hover:text-${event.color}/80 p-0 h-auto`}>
                        {t('masterclasses.button_details')} <CalendarCheck2 className="ml-2 h-4 w-4" />
                     </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </PageWrapper>
      );
    };

    export default Masterclasses;