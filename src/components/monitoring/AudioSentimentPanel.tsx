import React from 'react';
import { motion } from 'motion/react';
import { Sentiment } from '@/src/types';
import { Waves, Volume2, Activity } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const AudioSentimentPanel: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
  const getStatus = () => {
    switch (sentiment) {
      case 'distressed': return { label: 'High Agitation', color: 'bg-danger-natural', icon: Activity };
      case 'agitated': return { label: 'Raised Tone', color: 'bg-neutral-natural', icon: Volume2 };
      case 'positive': return { label: 'Positive Tone', color: 'bg-accent-natural', icon: Volume2 };
      default: return { label: 'Calm Environment', color: 'bg-primary-natural/20', icon: Volume2 };
    }
  };

  const status = getStatus();

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 border border-white/20 flex items-center gap-4">
      <div className="flex gap-1 h-6 items-center">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            animate={{
              height: sentiment === 'distressed' || sentiment === 'agitated' 
                ? [8, 24, 8, 16, 8] 
                : [8, 12, 8]
            }}
            transition={{
              repeat: Infinity,
              duration: 0.5 + i * 0.1,
              ease: "easeInOut"
            }}
            className={cn("w-1 rounded-full", status.color)}
          />
        ))}
      </div>
      
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 leading-none mb-1">Audio Perception</p>
        <div className="flex items-center gap-2">
          <status.icon className={cn("w-3 h-3", status.color.replace('bg-', 'text-'))} />
          <span className="text-xs font-bold text-white tracking-wide">{status.label}</span>
        </div>
      </div>
    </div>
  );
};
