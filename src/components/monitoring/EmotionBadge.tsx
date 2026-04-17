import React from 'react';
import { Emotion } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface EmotionBadgeProps {
  emotion: Emotion;
}

export const EmotionBadge: React.FC<EmotionBadgeProps> = ({ emotion }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={emotion}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="px-4 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-text-natural border border-border-natural flex items-center gap-2 shadow-sm font-sans"
      >
        <div className={cn(
          "w-2 h-2 rounded-full",
          emotion === 'happy' ? "bg-accent-natural" :
          emotion === 'stressed' ? "bg-danger-natural" :
          emotion === 'sad' ? "bg-blue-400" : "bg-neutral-natural"
        )} />
        <span className="text-[11px] font-black uppercase tracking-[0.1em]">● {emotion}</span>
      </motion.div>
    </AnimatePresence>
  );
};
