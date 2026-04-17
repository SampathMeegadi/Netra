import React, { useRef } from 'react';
import { useEmotion } from '@/src/hooks/useEmotion';
import { useRisk } from '@/src/hooks/useRisk';
import { WebcamFeed } from './monitoring/WebcamFeed';
import { EmotionBadge } from './monitoring/EmotionBadge';
import { Heart, Activity } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AudioSentimentPanel } from './monitoring/AudioSentimentPanel';
import { SystemStatusBar } from './SystemStatusBar';

export const ElderView: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { emotion, isAnalyzing } = useEmotion(videoRef, canvasRef);
  const { vitals, score, analysis, systemStatus, sentiment } = useRisk();

  return (
    <div className="min-h-full flex flex-col bg-bg-natural p-4 md:p-6 lg:p-10 gap-6 md:gap-8 overflow-x-hidden">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 shrink-0 px-2 lg:px-0">
        <div className="text-center sm:text-left">
          <h1 className="text-3xl md:text-4xl font-black font-serif text-primary-natural tracking-tight leading-none">Daily Wellness</h1>
          <p className="text-sm md:text-xl text-text-natural font-medium opacity-60 mt-2">Everything looks good today, Mrs. Devi.</p>
        </div>
        <div className="flex items-center justify-center sm:justify-end gap-4 scale-90 md:scale-100 origin-right">
          {systemStatus && <SystemStatusBar status={systemStatus} />}
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* LEFT: Large Webcam Feed */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          <div className="aspect-video relative rounded-2xl md:rounded-[3rem] overflow-hidden border-[8px] md:border-[16px] border-white shadow-2xl bg-black">
            <WebcamFeed videoRef={videoRef} isAnalyzing={isAnalyzing} />
            <canvas ref={canvasRef} className="hidden" />
            
            <div className="absolute top-4 md:top-8 left-4 md:left-8 flex flex-col gap-3 md:gap-4 scale-75 md:scale-100 origin-top-left">
              <EmotionBadge emotion={emotion} />
              <AudioSentimentPanel sentiment={sentiment} />
            </div>
          </div>
          
          {/* Bottom Banner inside Left Col */}
          <div className="bg-primary-natural p-6 md:p-8 rounded-2xl md:rounded-[3rem] flex flex-col sm:flex-row items-center justify-between text-white shadow-xl shadow-primary-natural/20 gap-6">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 animate-bounce">
                <Heart className="w-8 md:w-10 h-8 md:h-10 text-white" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Emotion Analysis</p>
                <p className="text-lg md:text-2xl font-serif font-bold italic leading-tight">
                  {analysis?.action || `You seem ${emotion} right now. How can I help?`}
                </p>
              </div>
            </div>
            <button className="w-full sm:w-auto whitespace-nowrap bg-white text-primary-natural px-8 md:px-10 py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:scale-105 transition-transform shadow-lg">
              Call Support
            </button>
          </div>
        </div>

        {/* RIGHT: Combined Panel */}
        <div className="xl:col-span-4 flex flex-col gap-6 md:gap-8">
          {/* Right Top: Risk indicator */}
          <div className={cn(
            "p-6 md:p-8 rounded-2xl md:rounded-[3rem] border shadow-lg transition-all duration-500",
            score < 30 ? "bg-accent-natural/10 border-accent-natural/30" :
            score < 60 ? "bg-neutral-natural/10 border-neutral-natural/30" :
            "bg-danger-natural/10 border-danger-natural/30"
          )}>
            <div className="flex justify-between items-start mb-4 md:mb-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-natural opacity-40">System Safety</h3>
              <div className={cn(
                "w-3 h-3 md:w-4 md:h-4 rounded-full shadow-inner",
                score < 30 ? "bg-accent-natural" : "bg-danger-natural"
              )} />
            </div>
            <div className="flex items-baseline gap-2 md:gap-3">
              <span className="text-5xl md:text-7xl font-black text-primary-natural font-serif leading-none tracking-tighter">{score}%</span>
              <span className="text-base md:text-xl font-bold text-primary-natural opacity-40 mb-1 md:mb-2">RISK</span>
            </div>
            {analysis && (
              <p className="text-base md:text-lg text-primary-natural/70 mt-4 md:mt-6 leading-relaxed font-sans font-medium italic">
                "{analysis.reason}"
              </p>
            )}
          </div>

          {/* Right Bottom: Detailed Vitals */}
          <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3rem] border border-border-natural shadow-xl flex flex-col overflow-hidden">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-natural opacity-30 mb-6 md:mb-8 underline underline-offset-8">Vital Statistics</h3>
             <div className="space-y-8 md:space-y-12">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="p-4 md:p-5 bg-accent-natural/10 rounded-2xl md:rounded-3xl group-hover:scale-110 transition-transform"><Heart className="w-6 md:w-8 h-6 md:h-8 text-accent-natural" /></div>
                    <div>
                      <span className="text-xl md:text-2xl font-bold text-primary-natural block font-serif leading-tight">Heart Rate</span>
                      <span className="text-[8px] md:text-[10px] text-text-natural opacity-40 font-black tracking-widest uppercase">Safe: 60-100</span>
                    </div>
                  </div>
                  <span className="text-3xl md:text-5xl font-black text-primary-natural font-serif">{vitals.heartRate}</span>
                </div>
                
                <div className="h-px bg-border-natural opacity-50" />

                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="p-4 md:p-5 bg-primary-natural/10 rounded-2xl md:rounded-3xl group-hover:scale-110 transition-transform"><Activity className="w-6 md:w-8 h-6 md:h-8 text-primary-natural" /></div>
                    <div>
                      <span className="text-xl md:text-2xl font-bold text-primary-natural block font-serif leading-tight">BP</span>
                      <span className="text-[8px] md:text-[10px] text-text-natural opacity-40 font-black tracking-widest uppercase">120/80</span>
                    </div>
                  </div>
                  <span className="text-2xl md:text-4xl font-black text-primary-natural font-serif whitespace-nowrap">{vitals.bloodPressure}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
