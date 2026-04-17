import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BehaviourPattern } from '@/src/types';

export const BehaviourPatternViz: React.FC<{ patterns: BehaviourPattern[] }> = ({ patterns }) => {
  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3rem] border border-border-natural shadow-xl h-[400px] md:h-[500px] flex flex-col overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-natural font-serif leading-none">Activity Signature</h3>
          <p className="text-xs md:text-sm text-text-natural opacity-40 mt-1 md:mt-2 font-medium tracking-tight whitespace-nowrap">Weekly Mobility vs Rest Cycle Detection</p>
        </div>
        <div className="flex gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-primary-natural" />
            <span className="text-[8px] md:text-[10px] font-bold text-primary-natural opacity-40 uppercase tracking-widest">Activity</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-neutral-natural" />
            <span className="text-[8px] md:text-[10px] font-bold text-primary-natural opacity-40 uppercase tracking-widest">Sleep</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={patterns}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0d1" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#5A5A40', fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: '#f9f7f2' }}
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px' }}
            />
            <Bar dataKey="activity" radius={[4, 4, 4, 4]} barSize={24}>
              {patterns.map((entry, index) => (
                <Cell key={index} fill={entry.activity > 60 ? '#5A5A40' : '#81b29a'} />
              ))}
            </Bar>
            <Bar dataKey="sleep" fill="#f2cc8f" radius={[4, 4, 4, 4]} barSize={8} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4 shrink-0">
        <div className="p-3 md:p-4 bg-bg-natural rounded-xl md:rounded-2xl border border-border-natural">
          <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary-natural opacity-40 mb-1">Weekly Deviation</p>
          <p className="text-xl md:text-2xl font-black text-primary-natural font-serif">-14.2%</p>
        </div>
        <div className="p-3 md:p-4 bg-bg-natural rounded-xl md:rounded-2xl border border-border-natural">
          <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary-natural opacity-40 mb-1">Stability index</p>
          <p className="text-xl md:text-2xl font-black text-primary-natural font-serif">High</p>
        </div>
      </div>
    </div>
  );
};
