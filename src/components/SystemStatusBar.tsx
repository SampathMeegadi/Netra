import React from 'react';
import { SystemStatus } from '@/src/types';
import { Camera, Mic, Cpu, RefreshCw } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

export const SystemStatusBar: React.FC<{ status: SystemStatus }> = ({ status }) => {
  return (
    <div className="bg-card-natural border border-border-natural px-6 py-3 rounded-full shadow-sm flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
      <div className="flex items-center gap-2 text-primary-natural/40">
        <Camera size={14} className={cn(status.camera === 'online' ? "text-accent-natural" : "text-danger-natural")} />
        <span>Cam: {status.camera}</span>
      </div>
      
      <div className="flex items-center gap-2 text-primary-natural/40">
        <Mic size={14} className={cn(status.mic === 'online' ? "text-accent-natural" : "text-danger-natural")} />
        <span>Mic: {status.mic}</span>
      </div>

      <div className="h-4 w-px bg-border-natural" />

      <div className="flex items-center gap-3">
        <div className="p-1 px-2.5 rounded-full bg-accent-natural/10 text-accent-natural flex items-center gap-2">
          <Cpu size={12} className="animate-spin-slow" />
          <span>NETRA Engine {status.aiEngine}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-primary-natural/20 ml-auto">
        <RefreshCw size={12} />
        <span>Last Sync: {status.lastSync.split('T')[1].split('.')[0]}</span>
      </div>
    </div>
  );
};
