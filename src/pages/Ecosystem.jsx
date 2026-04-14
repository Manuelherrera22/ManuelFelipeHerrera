import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
    import { motion } from 'framer-motion';
    import { useTranslation } from 'react-i18next';
    import { Brain, Music, Users, Bot, Box, Briefcase, Zap, Cpu, Share2, Martini } from 'lucide-react';
    import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
    import PageWrapper from '@/components/PageWrapper';

    const Ecosystem = () => {
      const { t } = useTranslation();

      const holding = { nameKey: "ecosystem.holding_name", id: "ilyrai-holding", position: { x: 50, y: 5 }, color: "primary", icon: <Share2 /> };
      
      const independentEntities = [
        { id: "ilyr-ai", nameKey: "ecosystem.ilyr_ai_name", year: "2025", descriptionKey: "ecosystem.ilyr_ai_desc", icon: <Cpu />, color: "border-purple-500", textColor: "text-purple-500", bgColor: "bg-purple-500", position: { x: 20, y: 45 }, parent: "ilyrai-holding" },
        { id: "mr-mixology-hub", nameKey: "ecosystem.mr_mixology_name", descriptionKey: "ecosystem.mr_mixology_desc", icon: <Martini />, color: "border-amber-500", textColor: "text-amber-500", bgColor: "bg-amber-500", position: { x: 40, y: 45 }, parent: "ilyrai-holding" },
        { id: "solai", nameKey: "ecosystem.solai_name", descriptionKey: "ecosystem.solai_desc", icon: <Music />, color: "border-pink-500", textColor: "text-pink-500", bgColor: "bg-pink-500", position: { x: 60, y: 45 }, parent: "ilyrai-holding" },
        { id: "kary-ai", nameKey: "ecosystem.kary_ai_name", descriptionKey: "ecosystem.kary_ai_desc", icon: <Users />, color: "border-orange-500", textColor: "text-orange-500", bgColor: "bg-orange-500", position: { x: 80, y: 45 }, parent: "ilyrai-holding" },
        { id: "nuwaverse", nameKey: "ecosystem.nuwaverse_name", descriptionKey: "ecosystem.nuwaverse_desc", icon: <Bot />, color: "border-teal-500", textColor: "text-teal-500", bgColor: "bg-teal-500", position: { x: 50, y: 70 }, parent: "ilyrai-holding" }, 
      ];

      const holdingSubsidiaries = [
        { id: "album-corvus", nameKey: "ecosystem.album_corvus_name", year: "2017", descriptionKey: "ecosystem.album_corvus_desc", icon: <Briefcase />, color: "border-blue-500", textColor: "text-blue-500", bgColor: "bg-blue-500", position: { x: 15, y: 25 }, parent: "ilyrai-holding" },
        { id: "phantom-fungi", nameKey: "ecosystem.phantom_fungi_name", year: "2022", descriptionKey: "ecosystem.phantom_fungi_desc", icon: <Zap />, color: "border-green-500", textColor: "text-green-500", bgColor: "bg-green-500", position: { x: 85, y: 25 }, parent: "ilyrai-holding" },
      ];
      
      const allDivisions = [...holdingSubsidiaries, ...independentEntities];

      const [lines, setLines] = useState([]);
      const nodeRefs = useRef({});
      const containerRef = useRef(null);
      const contentRef = useRef(null);

      const calculateMinHeight = () => {
        let maxY = 0;
        [holding, ...allDivisions].forEach(node => {
            if (node.position.y > maxY) {
                maxY = node.position.y;
            }
        });
        return maxY + 20; 
      };
      
      const minContentHeight = calculateMinHeight();


      useLayoutEffect(() => {
        const calculateLinesInternal = () => {
          if (!containerRef.current || !contentRef.current) {
            return;
          }
          
          const allNodesMap = new Map();
          if (nodeRefs.current[holding.id]) {
              allNodesMap.set(holding.id, { ...holding, ref: nodeRefs.current[holding.id] });
          }
          allDivisions.forEach(d => {
              if (nodeRefs.current[d.id]) {
                  allNodesMap.set(d.id, { ...d, ref: nodeRefs.current[d.id] });
              }
          });

          const newLines = [];
          
          allDivisions.forEach(child => {
            if (child.parent) {
              const parentNodeData = allNodesMap.get(child.parent);
              const childNodeData = allNodesMap.get(child.id);

              if (parentNodeData && parentNodeData.ref && childNodeData && childNodeData.ref) {
                const parentRect = parentNodeData.ref.getBoundingClientRect();
                const childRect = childNodeData.ref.getBoundingClientRect();
                const contentRect = contentRef.current.getBoundingClientRect();

                if (parentRect.width === 0 || parentRect.height === 0 || childRect.width === 0 || childRect.height === 0) {
                  return; 
                }

                const x1 = parentRect.left + parentRect.width / 2 - contentRect.left;
                const y1 = parentRect.top + parentRect.height / 2 - contentRect.top;
                const x2 = childRect.left + childRect.width / 2 - contentRect.left;
                const y2 = childRect.top + childRect.height / 2 - contentRect.top;
                
                newLines.push({
                  id: `${child.parent}-${child.id}`,
                  x1, y1, x2, y2,
                });
              }
            }
          });

          setLines(currentLines => {
            if (JSON.stringify(newLines) !== JSON.stringify(currentLines)) {
              return newLines;
            }
            return currentLines;
          });
        };
        
        calculateLinesInternal(); 
        
        const resizeObserver = new ResizeObserver(calculateLinesInternal);
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }
         if (contentRef.current) {
            resizeObserver.observe(contentRef.current);
        }
        
        return () => {
            const currentContainer = containerRef.current;
            const currentContent = contentRef.current;
            if (currentContainer) {
                resizeObserver.unobserve(currentContainer);
            }
            if (currentContent) {
                resizeObserver.unobserve(currentContent);
            }
            resizeObserver.disconnect();
        };
      }, [allDivisions, holding]);
      
      const cardVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: (i) => ({ 
            opacity: 1, 
            scale: 1, 
            transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 + 0.2 } 
        })
      };

      const NodeCard = ({ nodeData, isHolding = false, index }) => (
        <motion.div
          key={nodeData.id}
          ref={el => {
              nodeRefs.current[nodeData.id] = el;
            }}
          custom={index}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.05, zIndex: 20, y: -5 }}
          className="absolute z-10 cursor-pointer"
          style={{ 
            left: `${nodeData.position.x}%`, 
            top: `${nodeData.position.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <Card className={`w-40 md:w-48 shadow-xl hover:shadow-2xl transition-all duration-300 bg-card/90 dark:bg-card/80 border-2 ${isHolding ? 'border-primary dark:border-secondary' : nodeData.color}`}>
            <CardHeader className="items-center text-center p-3 pt-4">
              <div className={`p-2.5 rounded-full ${isHolding ? 'bg-primary dark:bg-secondary text-primary-foreground dark:text-secondary-foreground' : `${nodeData.bgColor} text-white`} mb-1.5`}>
                {React.cloneElement(nodeData.icon, {className: "h-6 w-6"})}
              </div>
              <CardTitle className={`text-sm md:text-base font-semibold ${isHolding ? 'text-primary dark:text-secondary' : nodeData.textColor}`}>
                {t(nodeData.nameKey)} {nodeData.year && <span className="text-xs">({nodeData.year})</span>}
              </CardTitle>
            </CardHeader>
            {!isHolding && nodeData.descriptionKey && (
                <CardContent className="p-3 pt-0 text-center">
                <CardDescription className="text-xs text-foreground/80 dark:text-foreground/70">
                    {t(nodeData.descriptionKey)}
                </CardDescription>
                </CardContent>
            )}
          </Card>
        </motion.div>
      );

      return (
        <PageWrapper>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-primary dark:text-primary-foreground"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {t('ecosystem.title')}
          </motion.h1>

          <div ref={containerRef} className="relative w-full h-[70vh] max-h-[800px] min-h-[500px] border border-border/30 rounded-xl p-4 glass-card shadow-inner overflow-auto">
            <div ref={contentRef} className="relative w-full" style={{ height: `${minContentHeight}vh`}}>
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="xMidYMid meet">
                {lines.map(line => (
                    <motion.line
                    key={line.id}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    className="stroke-current text-secondary/80 dark:text-primary/60"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "circOut", delay: 0.5 }} 
                    />
                ))}
                </svg>
                
                <NodeCard nodeData={holding} isHolding={true} index={0}/>
                {allDivisions.map((division, idx) => (
                <NodeCard key={division.id} nodeData={division} index={idx + 1} />
                ))}
            </div>
          </div>
        </PageWrapper>
      );
    };

    export default Ecosystem;