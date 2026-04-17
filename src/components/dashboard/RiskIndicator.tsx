import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { format } from 'date-fns';
import { RiskEntry } from '@/src/types';
import { cn } from '@/src/lib/utils';

interface RiskIndicatorProps {
  score: number;
  history: RiskEntry[];
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({ score, history }) => {
  const isHigh = score > 60;
  const color = isHigh ? '#e07a5f' : '#81b29a';

  return (
    <div className="bg-card-natural p-8 rounded-[2rem] shadow-sm border border-border-natural">
       <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-primary-natural font-serif">Risk Summary</h2>
          <p className="text-4xl font-black text-primary-natural mt-2">{score}%</p>
        </div>
        <div className="text-right">
          <span className={cn(
            "text-[10px] font-black uppercase px-3 py-1 rounded-full",
            isHigh ? "text-danger-natural bg-danger-natural/10" : "text-accent-natural bg-accent-natural/10"
          )}>
            Status: {isHigh ? 'Critical' : 'Safe'}
          </span>
        </div>
      </div>
      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history}>
            <defs>
              <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0d1" />
            <XAxis dataKey="timestamp" tickFormatter={(t) => format(new Date(t), 'HH:mm')} fontSize={10} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} fontSize={10} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid #e0e0d1', fontSize: '12px' }} />
            <Area type="monotone" dataKey="score" stroke={color} fill="url(#riskGrad)" strokeWidth={3} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
