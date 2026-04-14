import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeInOut" } }
};

const PageWrapper = ({ children, showBackButton = true }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="container mx-auto container-padding section-padding relative"
    >
      {!isHomePage && showBackButton && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 md:absolute md:top-8 md:left-8 md:bottom-auto md:transform-none"
        >
          <Button asChild variant="outline" className="bg-background/80 dark:bg-background/70 backdrop-blur-md shadow-lg hover:bg-accent text-primary dark:text-secondary-foreground">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('general.button_back_home')}
            </Link>
          </Button>
        </motion.div>
      )}
      {children}
    </motion.div>
  );
};

export default PageWrapper;