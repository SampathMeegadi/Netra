import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, CloudLightning } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const MedicalUploadCard: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsComplete(true);
    }, 2000);
  };

  return (
    <div className="bg-card-natural p-10 rounded-[3rem] border border-border-natural shadow-xl flex flex-col items-center text-center overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <FileText size={120} />
      </div>

      <div className={cn(
        "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-500",
        isComplete ? "bg-accent-natural text-white" : "bg-bg-natural text-primary-natural shadow-inner"
      )}>
        {isComplete ? <CheckCircle2 size={40} /> : <Upload size={32} className={cn(isUploading && "animate-bounce")} />}
      </div>

      <h3 className="text-2xl font-bold font-serif text-primary-natural mb-3 tracking-tight">Health History</h3>
      <p className="text-sm text-text-natural opacity-40 mb-8 max-w-[240px] leading-relaxed font-medium">
        Inject offline context by uploading previous medical reports or BP logs.
      </p>

      {isComplete ? (
        <div className="w-full">
          <div className="p-4 bg-accent-natural/10 rounded-2xl border border-accent-natural/20 flex items-center gap-3 text-left mb-6">
            <CloudLightning className="text-accent-natural shrink-0" size={20} />
            <p className="text-xs font-bold text-accent-natural">AI is processing historical patterns for better accuracy.</p>
          </div>
          <button 
            disabled
            className="w-full py-5 bg-bg-natural text-primary-natural/40 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] cursor-not-allowed"
          >
            Processing Report
          </button>
        </div>
      ) : (
        <button 
          onClick={handleUpload}
          disabled={isUploading}
          className="w-full py-5 bg-primary-natural text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all shadow-lg active:scale-95 disabled:opacity-50"
        >
          {isUploading ? "Uploading Data..." : "Upload Medical File"}
        </button>
      )}

      <p className="mt-6 text-[9px] font-black uppercase tracking-widest text-primary-natural/20">Supports PDF, JPG, HealthConnect</p>
    </div>
  );
};
