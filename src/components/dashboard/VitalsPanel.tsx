import React from 'react';
import { Heart, Activity, TrendingUp } from 'lucide-react';
import { Vitals } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const VitalsPanel: React.FC<{ vitals: Vitals }> = ({ vitals }) => {
  const cards = [
    { label: 'Heart Rate', value: `${vitals.heartRate} bpm`, icon: Heart, color: 'text-primary-natural' },
    { label: 'Blood Pressure', value: vitals.bloodPressure, icon: Activity, color: 'text-accent-natural' },
    { label: 'Last Active', value: '12m ago', icon: TrendingUp, color: 'text-neutral-natural' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-card-natural p-4 md:p-6 rounded-xl md:rounded-[1.5rem] shadow-sm border border-border-natural flex items-center justify-between group hover:bg-bg-natural transition-all min-w-0 overflow-hidden">
          <div className="min-w-0">
            <p className="text-[8px] md:text-[10px] font-bold text-text-natural opacity-50 uppercase tracking-widest mb-1 truncate">{c.label}</p>
            <p className="text-xl md:text-2xl font-bold text-primary-natural font-serif truncate">{c.value}</p>
          </div>
          <div className="p-2 md:p-3 bg-white rounded-lg md:rounded-xl shadow-sm shrink-0 ml-2">
            <c.icon className={cn(c.color, "w-5 h-5 md:w-6 md:h-6")} />
          </div>
        </div>
      ))}
    </div>
  );
};
