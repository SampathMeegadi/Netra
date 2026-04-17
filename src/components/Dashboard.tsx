import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Activity, Heart, Bell, AlertTriangle, TrendingUp, User } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { Vitals, Alert, RiskEntry } from '@/src/types';

export default function Dashboard() {
  const [vitals, setVitals] = useState<Vitals>({ heartRate: 72, bloodPressure: '120/80', lastMovement: new Date().toISOString() });
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [history, setHistory] = useState<RiskEntry[]>([]);
  const [currentScore, setCurrentScore] = useState(25);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statusRes = await fetch('/api/status');
        const statusData = await statusRes.json();
        setVitals(statusData.vitals);
        setAlerts(statusData.alerts);
        setCurrentScore(statusData.riskScore);

        const historyRes = await fetch('/api/history');
        const historyData = await historyRes.json();
        setHistory(historyData);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 space-y-6 bg-bg-natural min-h-screen">
      <header className="flex justify-between items-center bg-card-natural p-6 rounded-3xl shadow-sm border border-border-natural">
        <div>
          <h1 className="text-2xl font-bold text-primary-natural font-serif">Health Summary</h1>
          <p className="text-sm text-text-natural opacity-60 font-sans italic">Patient: Mrs. Shanti Devi (Room 402)</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-accent-natural text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            System Active
          </div>
          <div className="w-10 h-10 bg-border-natural rounded-full" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard 
          icon={<Heart className="text-primary-natural" />} 
          label="Heart Rate" 
          value={`${vitals.heartRate} bpm`} 
          trend="Stable"
          color="primary"
        />
        <MetricCard 
          icon={<Activity className="text-primary-natural" />} 
          label="Blood Pressure" 
          value={vitals.bloodPressure} 
          trend="Normal"
          color="accent"
        />
        <MetricCard 
          icon={<TrendingUp className="text-primary-natural" />} 
          label="Risk Score" 
          value={`${currentScore}%`} 
          trend={currentScore > 50 ? 'Increasing' : 'Safe'}
          color={currentScore > 50 ? 'danger' : 'accent'}
        />
        <MetricCard 
          icon={<Bell className="text-primary-natural" />} 
          label="Recent Alerts" 
          value={alerts.length.toString()} 
          trend="Last 24h"
          color="neutral"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card-natural p-8 rounded-[2rem] shadow-sm border border-border-natural">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-primary-natural font-serif">Activity Trend (24h)</h2>
            <select className="bg-bg-natural border-border-natural text-xs rounded-lg px-3 py-1.5 focus:ring-0 font-sans outline-none">
              <option>Last hour</option>
              <option>Last 24 hours</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#81b29a" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#81b29a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0d1" />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={(t) => format(new Date(t), 'HH:mm')} 
                  fontSize={10} 
                  tick={{fill: '#3d405b', opacity: 0.5}}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis domain={[0, 100]} fontSize={10} tick={{fill: '#3d405b', opacity: 0.5}} axisLine={false} tickLine={false} />
                <Tooltip 
                  labelFormatter={(t) => format(new Date(t), 'HH:mm:ss')}
                  contentStyle={{ borderRadius: '16px', border: '1px solid #e0e0d1', backgroundColor: '#ffffff', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}
                 />
                <Area type="monotone" dataKey="score" stroke="#81b29a" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card-natural p-8 rounded-[2rem] shadow-sm border border-border-natural flex flex-col">
          <h2 className="text-lg font-bold text-primary-natural font-serif mb-6">Recent Alerts</h2>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {alerts.length === 0 ? (
              <div className="text-center py-10 text-text-natural opacity-40 italic font-serif">No active alerts</div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="flex gap-4 p-4 rounded-2xl bg-bg-natural border border-border-natural group hover:bg-white transition-colors">
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-2 shrink-0 animate-pulse",
                    alert.severity === 'high' ? "bg-danger-natural" : "bg-neutral-natural"
                  )} />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-text-natural text-sm font-sans">{alert.type}</h4>
                      <span className="text-[10px] text-text-natural opacity-40 font-mono">{format(new Date(alert.timestamp), 'HH:mm')}</span>
                    </div>
                    <p className="text-xs text-text-natural opacity-60 mt-1 leading-relaxed font-sans">{alert.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, trend, color }: any) {
  const colors: any = {
    primary: "bg-primary-natural text-white",
    accent: "bg-accent-natural text-white",
    neutral: "bg-neutral-natural text-text-natural",
    danger: "bg-danger-natural text-white",
  };

  return (
    <div className="bg-card-natural p-6 rounded-[1.5rem] shadow-sm border border-border-natural flex flex-col justify-between group hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 bg-bg-natural rounded-xl group-hover:scale-110 transition-transform">{icon}</div>
        <span className="text-[10px] font-black uppercase tracking-[0.1em] text-text-natural opacity-30 font-sans">{trend}</span>
      </div>
      <div>
        <p className="text-[10px] font-bold text-text-natural opacity-50 uppercase tracking-widest mb-1 font-sans">{label}</p>
        <p className="text-2xl font-bold text-primary-natural font-serif">{value}</p>
      </div>
    </div>
  );
}
