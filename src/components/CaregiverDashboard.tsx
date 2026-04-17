import React from 'react';
import { useRisk } from '@/src/hooks/useRisk';
import { RiskIndicator } from './dashboard/RiskIndicator';
import { VitalsPanel } from './dashboard/VitalsPanel';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { Bot, Sparkles, Phone } from 'lucide-react';
import { AIInsightPanel } from './dashboard/AIInsightPanel';
import { BehaviourPatternViz } from './dashboard/BehaviourPattern';
import { MedicalUploadCard } from './dashboard/MedicalUploadCard';

export const CaregiverDashboard: React.FC = () => {
  const { vitals, alerts, history, score, analysis, isLoading, error, patterns } = useRisk();

  if (isLoading && history.length === 0) {
    return (
      <div className="p-4 md:p-8 flex items-center justify-center min-vh-screen bg-bg-natural">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-natural border-t-transparent rounded-full animate-spin" />
          <p className="text-primary-natural font-bold font-serif">Syncing with Health Engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-bg-natural min-h-screen max-w-full overflow-x-hidden">
      {error && (
        <div className="bg-danger-natural text-white px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg animate-pulse">
          <p className="font-bold text-center md:text-left text-sm md:text-base">⚠️ Connection Issue: {error}</p>
          <button onClick={() => window.location.reload()} className="bg-white/20 px-4 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase">Reconnect</button>
        </div>
      )}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
        <div>
          <p className="text-[10px] font-black uppercase text-text-natural opacity-40 tracking-widest mb-1">Care Management</p>
          <h1 className="text-2xl md:text-3xl font-bold font-serif text-primary-natural">Analytics & Vitals</h1>
        </div>
        <div className="text-left sm:text-right font-sans">
          <p className="text-sm font-bold text-primary-natural">Mrs. Shanti Devi</p>
          <p className="text-[10px] md:text-xs text-text-natural opacity-40">Age: 78 | Room: 402</p>
        </div>
      </header>

      <VitalsPanel vitals={vitals} />

      {/* AI Analysis Section */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-primary-natural p-6 md:p-8 rounded-2xl md:rounded-[2rem] text-white shadow-lg overflow-hidden relative">
            <Bot className="absolute -bottom-4 -right-4 w-24 md:w-32 h-24 md:h-32 opacity-10" />
            <h3 className="text-[8px] md:text-[10px] font-black uppercase text-white/40 tracking-[0.2em] mb-3 md:mb-4">AI Reason for Score</h3>
            <p className="text-lg md:text-xl font-medium font-serif leading-relaxed italic">"{analysis.reason}"</p>
            <p className="text-[10px] md:text-xs mt-3 md:mt-4 text-white/60 font-mono">{analysis.prediction}</p>
          </div>
          <div className="bg-accent-natural p-6 md:p-8 rounded-2xl md:rounded-[2rem] text-white shadow-lg overflow-hidden relative">
            <Sparkles className="absolute -bottom-4 -right-4 w-24 md:w-32 h-24 md:h-32 opacity-10" />
            <h3 className="text-[8px] md:text-[10px] font-black uppercase text-white/40 tracking-[0.2em] mb-3 md:mb-4">Recommended Actions</h3>
            <p className="text-lg md:text-xl font-medium font-serif leading-relaxed">{analysis.action}</p>
            <div className="mt-3 md:mt-4 flex gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-white">Verified Analysis</span>
            </div>
          </div>
        </div>
      )}

      {/* Secondary Data Layer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start">
        <div className="xl:col-span-8 flex flex-col gap-6 md:gap-8">
          <div className="overflow-x-hidden w-full">
            <RiskIndicator score={score} history={history} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <AIInsightPanel insights={analysis?.insights || []} />
            <BehaviourPatternViz patterns={patterns} />
          </div>
        </div>
        
        <div className="xl:col-span-4 flex flex-col gap-6 md:gap-8">
          <MedicalUploadCard />
          
          {/* Emergency Hub */}
          <div className={cn(
            "p-6 md:p-10 rounded-2xl md:rounded-[3rem] border transition-all duration-700 flex flex-col items-center text-center",
            score > 60 
              ? "bg-danger-natural border-white/20 text-white shadow-2xl shadow-danger-natural/30 animate-pulse lg:scale-105" 
              : "bg-white border-border-natural text-primary-natural shadow-sm opacity-50 grayscale"
          )}>
            <div className="w-16 md:w-20 h-16 md:h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 md:mb-6">
              <Phone className={cn("w-8 md:w-10 h-8 md:h-10", score > 60 ? "text-white" : "text-primary-natural")} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-serif mb-2 md:mb-3 tracking-tight">Emergency Hub</h3>
            <p className="text-xs md:text-sm mb-6 md:mb-8 px-2 md:px-6 opacity-80 leading-relaxed font-medium">Direct line to primary caregivers and emergency response.</p>
            <button className={cn(
              "w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-[0.2em] text-[8px] md:text-[10px] transition-all shadow-lg",
              score > 60 ? "bg-white text-danger-natural hover:scale-105" : "bg-bg-natural text-primary-natural cursor-not-allowed"
            )}>
              Call Emergency
            </button>
          </div>

          <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3rem] border border-border-natural shadow-xl flex flex-col overflow-hidden">
            <h3 className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-primary-natural opacity-30 mb-6 md:mb-8 underline underline-offset-8">Recent Incidents</h3>
            <div className="space-y-4 md:space-y-6 max-h-[300px] md:max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {alerts.length === 0 ? (
                <p className="text-sm text-text-natural opacity-40 italic">No recent incidents recorded.</p>
              ) : (
                alerts.slice(0, 5).map(alert => (
                  <div key={alert.id} className="p-5 rounded-3xl bg-bg-natural/50 border border-border-natural/50 hover:bg-bg-natural transition-colors group">
                    <div className="flex justify-between items-start">
                       <h4 className="text-base font-bold text-primary-natural font-serif">{alert.type}</h4>
                       <span className="text-[10px] font-black opacity-30 uppercase tracking-widest">{format(new Date(alert.timestamp), 'HH:mm')}</span>
                    </div>
                    <p className="text-sm opacity-60 mt-2 leading-relaxed">{alert.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
