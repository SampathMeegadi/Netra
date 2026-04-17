import React, { useRef, useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface WebcamFeedProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  isAnalyzing: boolean;
}

export const WebcamFeed: React.FC<WebcamFeedProps> = ({ videoRef, isAnalyzing }) => {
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
    return () => stream?.getTracks().forEach(track => track.stop());
  }, []);

  return (
    <div className="relative group rounded-[2.5rem] overflow-hidden border-[12px] border-card-natural shadow-md bg-[#2c2c2c] aspect-video">
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        muted 
        className="w-full h-full object-cover opacity-90 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
      />
      
      {isAnalyzing && (
        <div className="absolute top-6 right-6 flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-accent-natural animate-pulse" />
           <span className="text-[10px] text-white font-mono uppercase tracking-widest">AI Sync...</span>
        </div>
      )}

      <div className="absolute bottom-6 right-6">
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="w-3 h-3" />
          Privacy Guard Active
        </div>
      </div>
    </div>
  );
};
