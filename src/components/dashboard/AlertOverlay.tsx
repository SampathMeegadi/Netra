import React, { useEffect } from 'react';
import { Bell, X, AlertTriangle, ShieldAlert } from 'lucide-react';
import { Alert } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';

interface AlertOverlayProps {
  alerts: Alert[];
  onDismiss: (id: number) => void;
}

export const AlertOverlay: React.FC<AlertOverlayProps> = ({ alerts, onDismiss }) => {
  const criticalAlerts = alerts.filter(a => a.severity === 'high');

  // Auto-dismiss logic for critical alerts
  useEffect(() => {
    criticalAlerts.forEach(alert => {
      const timer = setTimeout(() => {
        onDismiss(alert.id);
      }, 10000); // 10 seconds auto-dismiss
      return () => clearTimeout(timer);
    });
  }, [criticalAlerts, onDismiss]);

  return (
    <div className="fixed top-8 right-8 z-[100] flex flex-col gap-4 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {criticalAlerts.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="bg-danger-natural border-2 border-white/20 text-white p-5 rounded-[2rem] shadow-2xl pointer-events-auto flex items-start gap-4"
          >
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 animate-pulse">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Critical Alert</span>
                <button 
                  onClick={() => onDismiss(alert.id)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              <h4 className="font-bold font-serif text-lg leading-tight mt-1">{alert.type}</h4>
              <p className="text-sm opacity-80 mt-1 leading-relaxed">{alert.message}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
