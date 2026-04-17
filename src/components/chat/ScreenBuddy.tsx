import React from 'react';
import { motion } from 'motion/react';
import { Emotion } from '@/src/types';
import { Bot, Smile, Meh, Frown, Zap } from 'lucide-react';

interface ScreenBuddyProps {
  emotion: Emotion;
  isListening?: boolean;
}

export const ScreenBuddy: React.FC<ScreenBuddyProps> = ({ emotion, isListening }) => {
  const getAvatar = () => {
    switch (emotion) {
      case 'happy': return <Smile className="w-full h-full text-accent-natural" />;
      case 'sad': return <Frown className="w-full h-full text-primary-natural opacity-60" />;
      case 'stressed': return <Zap className="w-full h-full text-danger-natural animate-pulse" />;
      case 'neutral': return <Meh className="w-full h-full text-primary-natural" />;
      default: return <Bot className="w-full h-full text-primary-natural" />;
    }
  };

  return (
    <div className="relative w-24 h-24">
      {/* Glow Effect */}
      <motion.div
        animate={{
          scale: isListening ? [1, 1.2, 1] : 1,
          opacity: isListening ? [0.2, 0.4, 0.2] : 0.1,
        }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-0 bg-primary-natural rounded-full filter blur-xl"
      />
      
      {/* Avatar Container */}
      <motion.div
        animate={{
          y: [0, -4, 0],
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative w-full h-full bg-white rounded-3xl border-4 border-border-natural shadow-inner flex items-center justify-center p-4 overflow-hidden"
      >
        <div className="w-full h-full">
          {getAvatar()}
        </div>
        
        {/* Breathing Animation overlay */}
        <motion.div 
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent"
        />
      </motion.div>

      {/* Status Ring */}
      <svg className="absolute -inset-2 w-28 h-28 -rotate-90">
        <motion.circle
          cx="56"
          cy="56"
          r="54"
          fill="transparent"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="339"
          animate={{
            strokeDashoffset: isListening ? [339, 0, 339] : 0,
            opacity: isListening ? 1 : 0.2
          }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-primary-natural"
        />
      </svg>
    </div>
  );
};
