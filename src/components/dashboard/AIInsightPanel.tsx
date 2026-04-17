import React from 'react';
import { motion } from 'motion/react';
import { AIInsight } from '@/src/types';
import { Brain, Search, Lightbulb, TrendingUp } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const AIInsightPanel: React.FC<{ insights: AIInsight[] }> = ({ insights }) => {
  const getIcon = (layer: string) => {
    switch (layer) {
      case 'perception': return Search;
      case 'reasoning': return Brain;
      case 'prediction': return TrendingUp;
      default: return Lightbulb;
    }
  };

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3rem] border border-border-natural shadow-xl overflow-hidden">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <div className="min-w-0">
          <h3 className="text-xl md:text-2xl font-bold text-primary-natural font-serif leading-none truncate">AI Reasoning Engine</h3>
          <p className="text-[10px] md:text-sm text-text-natural opacity-40 mt-1 md:mt-2 font-medium tracking-tight truncate">XAI (Explainable AI) Layers</p>
        </div>
        <div className="p-3 md:p-4 bg-primary-natural/10 rounded-2xl md:rounded-3xl shrink-0 ml-2">
          <Brain className="w-6 md:w-8 h-6 md:h-8 text-primary-natural" />
        </div>
      </div>

      <div className="space-y-4 md:space-y-6">
        {insights.map((insight, idx) => {
          const Icon = getIcon(insight.layer);
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4 md:gap-6 group min-w-0"
            >
              <div className="relative flex flex-col items-center shrink-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-bg-natural rounded-xl md:rounded-2xl flex items-center justify-center border border-border-natural shadow-sm group-hover:bg-primary-natural group-hover:text-white transition-colors">
                  <Icon size={18} className="md:w-5 md:h-5" />
                </div>
                {idx !== insights.length - 1 && (
                  <div className="w-px h-full bg-border-natural mt-2 md:mt-4" />
                )}
              </div>
              
              <div className="pb-6 md:pb-8 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-primary-natural font-serif truncate">{insight.title}</h4>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[7px] md:text-[8px] font-black uppercase tracking-widest whitespace-nowrap",
                    insight.confidence > 0.8 ? "bg-accent-natural/20 text-accent-natural" : "bg-neutral-natural/20 text-neutral-natural"
                  )}>
                    {Math.round(insight.confidence * 100)}%
                  </span>
                </div>
                <p className="text-xs md:text-sm leading-relaxed text-text-natural opacity-60 mt-1 md:mt-2 line-clamp-3 lg:line-clamp-none">
                  {insight.description}
                </p>
                <div className="mt-2 text-[8px] md:text-[9px] uppercase font-black tracking-[0.2em] text-primary-natural/30">
                  Layer: {insight.layer}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Adaptation Loop Branding */}
      <div className="mt-2 pt-4 md:pt-6 border-t border-border-natural/50">
        <div className="flex items-center gap-2 md:gap-3 text-accent-natural">
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent-natural animate-ping shrink-0" />
          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] truncate">System Learning Cycle Active</span>
        </div>
      </div>
    </div>
  );
};
