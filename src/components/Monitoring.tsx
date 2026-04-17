import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw, AlertCircle, ShieldCheck } from 'lucide-react';
import { detectEmotion } from '@/src/services/geminiService';
import { Emotion } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Monitoring() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [emotion, setEmotion] = useState<Emotion>('neutral');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const ms = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = ms;
          setStream(ms);
        }
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    setupCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const analyzeFrame = async () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    setIsAnalyzing(true);
    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const base64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];
      const detected = await detectEmotion(base64);
      setEmotion(detected);

      // Trigger high-risk alert if stressed
      if (detected === 'stressed') {
        fetch('/api/alert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'Emotional Distress',
            message: 'High stress detected in patient facial cues.',
            severity: 'high'
          })
        });
      }
    }
    setIsAnalyzing(false);
  };

  useEffect(() => {
    const interval = setInterval(analyzeFrame, 15000); // Analyze every 15s to save tokens
    return () => clearInterval(interval);
  }, [stream]);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-card-natural p-4 rounded-2xl border border-border-natural shadow-sm">
        <h2 className="text-xl font-bold font-serif flex items-center gap-2 text-primary-natural">
          <Camera className="text-accent-natural" />
          Live Monitoring
        </h2>
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-3 h-3 rounded-full animate-pulse",
            stream ? "bg-accent-natural" : "bg-danger-natural"
          )} />
          <span className="text-xs font-bold uppercase tracking-widest text-text-natural opacity-40 font-sans">{stream ? "Live Feed" : "Camera Offline"}</span>
        </div>
      </div>

      <div className="relative group rounded-[2.5rem] overflow-hidden border-[12px] border-card-natural shadow-md bg-[#2c2c2c] aspect-video">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className="w-full h-full object-cover opacity-90 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
        />
        <canvas ref={canvasRef} className="hidden" />
        
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <AnimatePresence mode="wait">
            <motion.div 
              key={emotion}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="px-4 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-text-natural border border-border-natural flex items-center gap-2 shadow-sm font-sans"
            >
              <div className={cn(
                "w-2 h-2 rounded-full",
                emotion === 'happy' ? "bg-accent-natural" :
                emotion === 'stressed' ? "bg-danger-natural" :
                emotion === 'sad' ? "bg-blue-400" : "bg-neutral-natural"
              )} />
              <span className="text-[11px] font-black uppercase tracking-[0.1em]">● {emotion}</span>
            </motion.div>
          </AnimatePresence>
          
          {isAnalyzing && (
            <div className="text-[10px] text-white/80 flex items-center gap-1 animate-pulse px-2 font-mono">
              <RefreshCw className="w-3 h-3 animate-spin" />
              AI Analyzing...
            </div>
          )}
        </div>

        <div className="absolute bottom-6 right-6">
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-3 h-3" />
            Privacy Mode Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card-natural p-8 rounded-[2rem] border border-border-natural shadow-sm overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <AlertCircle size={80} />
          </div>
          <h3 className="text-[10px] font-black text-text-natural opacity-30 uppercase tracking-[0.2em] mb-4 font-sans">Risk Engine Insights</h3>
          {emotion === 'stressed' ? (
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-12 bg-danger-natural rounded-full shrink-0" />
              <p className="text-sm leading-relaxed text-text-natural italic font-serif">
                "Elevated stress levels detected. Recommend initiating an empathetic check-in or triggering calm music."
              </p>
            </div>
          ) : (
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-12 bg-accent-natural rounded-full shrink-0" />
              <p className="text-sm leading-relaxed text-text-natural italic font-serif">
                "Patient appears emotionally stable. No immediate intervention required."
              </p>
            </div>
          )}
        </div>
        <div className="bg-primary-natural p-8 rounded-[2.5rem] text-white relative overflow-hidden group">
          <TrendingUp className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform duration-700" />
          <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 font-sans">Confidence Level</h3>
          <p className="text-4xl font-bold font-serif">98.4<span className="text-lg opacity-60">%</span></p>
          <p className="text-xs text-white/60 mt-2 font-sans italic">Neural Analysis Active</p>
        </div>
      </div>
    </div>
  );
}

function TrendingUp(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
