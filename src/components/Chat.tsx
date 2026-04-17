import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Smile, MessageCircle } from 'lucide-react';
import { getEmpatheticResponse } from '@/src/services/geminiService';
import { Emotion } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function Chat({ currentEmotion = 'neutral' }: { currentEmotion?: Emotion }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Namaste! I am Netra, your companion. How are you feeling today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await getEmpatheticResponse(input, currentEmotion);
    
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] max-w-2xl mx-auto bg-card-natural rounded-[2.5rem] shadow-sm overflow-hidden border border-border-natural my-4">
      {/* Header */}
      <div className="bg-card-natural p-6 text-text-natural shrink-0 border-bottom border-border-natural">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-bg-natural p-2 rounded-2xl border border-border-natural">
              <Bot className="w-6 h-6 text-primary-natural" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight text-primary-natural font-serif">CareChat</h2>
              <div className="flex items-center gap-1.5 opacity-60 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-natural" />
                <span className="text-[10px] uppercase font-bold tracking-widest font-sans">System Active</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="bg-primary-natural text-white px-3 py-1.5 rounded-full text-[10px] uppercase font-bold flex items-center gap-2 font-sans tracking-wide">
              Bot-AI
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 bg-bg-natural/30 scrollbar-hide"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === 'user' ? "mr-auto" : "ml-auto flex-row-reverse"
              )}
            >
              <div className={cn(
                "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                msg.role === 'user' 
                  ? "bg-bg-natural text-text-natural rounded-bl-none border border-border-natural" 
                  : "bg-primary-natural text-white rounded-br-none shadow-sm"
              )}>
                {msg.content}
                <div className={cn(
                  "text-[9px] mt-1 opacity-40",
                  msg.role === 'user' ? "text-left font-mono" : "text-right font-mono"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <div className="flex gap-3 ml-auto items-center flex-row-reverse">
            <div className="flex gap-1 bg-primary-natural/10 p-2 rounded-full px-4 border border-primary-natural/5">
              <div className="w-1 h-1 rounded-full bg-primary-natural animate-bounce [animation-delay:-0.3s]" />
              <div className="w-1 h-1 rounded-full bg-primary-natural animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1 h-1 rounded-full bg-primary-natural animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-card-natural border-t border-border-natural shrink-0">
        <form onSubmit={handleSend} className="relative group flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
            placeholder="Type a message to patient..."
            className="flex-1 bg-bg-natural border border-border-natural rounded-full py-3 px-6 text-sm focus:ring-1 focus:ring-primary-natural outline-none text-text-natural"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="p-3 bg-primary-natural text-white rounded-full hover:bg-opacity-90 active:scale-95 transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex justify-center gap-6 mt-4 opacity-40">
          {["Loneliness", "Story", "Medication"].map((tip) => (
            <button key={tip} onClick={() => setInput(`Talk about ${tip}`)} className="text-[10px] font-bold text-text-natural uppercase tracking-[0.2em] hover:text-primary-natural transition-colors flex items-center gap-1 font-sans">
              <Sparkles className="w-2.5 h-2.5" />
              {tip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
