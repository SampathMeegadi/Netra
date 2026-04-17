import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Camera, 
  Settings, 
  Heart,
  Menu,
  X,
  Bot
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import Monitoring from './components/Monitoring';
import { ElderView } from './components/ElderView';
import { CaregiverDashboard } from './components/CaregiverDashboard';
import { ChatBox } from './components/chat/ChatBox';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useRisk } from './hooks/useRisk';
import { AlertOverlay } from './components/dashboard/AlertOverlay';

type Tab = 'dashboard' | 'chat' | 'monitoring';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { alerts, score, dismissAlert } = useRisk();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Elder View', icon: Camera },
    { id: 'chat', label: 'Companion', icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-bg-natural overflow-hidden font-sans">
      <AlertOverlay alerts={alerts} onDismiss={dismissAlert} />
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-card-natural border-r border-border-natural flex flex-col h-full z-50 shadow-sm"
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-primary-natural rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <Bot className="text-white w-6 h-6" />
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-xl tracking-tight text-primary-natural font-serif"
              >
                Netra
              </motion.span>
            )}
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-bg-natural rounded-lg text-primary-natural transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative font-sans",
                activeTab === item.id 
                  ? "bg-primary-natural text-white shadow-md shadow-primary-natural/10" 
                  : "text-gray-400 hover:bg-bg-natural hover:text-primary-natural"
              )}
            >
              <item.icon size={20} className={cn("shrink-0", activeTab === item.id ? "text-white" : "group-hover:scale-110 transition-transform")} />
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-semibold text-sm"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className={cn(
            "rounded-3xl p-4 transition-all duration-500",
            isSidebarOpen ? "bg-neutral-natural/10 border border-neutral-natural/20" : "bg-transparent"
          )}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-danger-natural rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <Heart className="text-white w-4 h-4" />
              </div>
              {isSidebarOpen && (
                <div className="overflow-hidden">
                  <p className="text-[10px] uppercase font-bold text-danger-natural tracking-widest font-sans">Emergency</p>
                  <p className="text-xs font-semibold text-text-natural whitespace-nowrap font-sans">Support SOS</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto relative bg-bg-natural">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="min-h-full w-full max-w-[1600px] mx-auto overflow-x-hidden"
            >
              {activeTab === 'dashboard' && <CaregiverDashboard />}
              {activeTab === 'monitoring' && <ElderView />}
              {activeTab === 'chat' && <div className="p-4 md:p-8 h-[calc(100vh-2rem)]"><ChatBox currentEmotion="neutral" /></div>}
            </motion.div>
          </AnimatePresence>

          {/* Floating AI Status Indicator */}
          <div className="fixed bottom-8 right-8 pointer-events-none">
            <div className="bg-white/80 backdrop-blur-xl px-4 py-2.5 rounded-full border border-border-natural shadow-sm flex items-center gap-3 animate-bounce shadow-primary-natural/10">
              <div className="w-2 h-2 rounded-full bg-accent-natural" />
              <span className="text-[10px] font-bold text-text-natural uppercase tracking-widest font-sans">Netra AI Engine Active</span>
            </div>
          </div>
        </main>
    </div>
  );
}
