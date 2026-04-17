import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, Mic, MicOff, Globe, Volume2, VolumeX } from 'lucide-react';
import { useChat } from '@/src/hooks/useChat';
import { Emotion } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenBuddy } from './ScreenBuddy';

// Speech Recognition Types
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

export const ChatBox: React.FC<{ currentEmotion: Emotion }> = ({ currentEmotion }) => {
  const { messages, isTyping, sendMessage } = useChat(currentEmotion);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'en' ? 'en-US' : 'hi-IN';

      recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const speak = (text: string) => {
    if (!ttsEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'en' ? 'en-IN' : 'hi-IN';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (messages.length > 0 && messages[messages.length - 1].role === 'assistant') {
      speak(messages[messages.length - 1].content);
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const onSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-card-natural rounded-2xl md:rounded-[2.5rem] shadow-sm overflow-hidden border border-border-natural">
      <div className="bg-card-natural p-4 md:p-6 text-text-natural shrink-0 border-b border-border-natural">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-6">
            <div className="scale-75 md:scale-100 origin-left">
              <ScreenBuddy emotion={currentEmotion} isListening={isListening} />
            </div>
            <div>
              <h2 className="font-bold text-xl md:text-2xl leading-tight text-primary-natural font-serif">Netra AI</h2>
              <div className="flex items-center gap-2 md:gap-3 mt-1 md:mt-2">
                <button 
                  onClick={() => setLanguage(l => l === 'en' ? 'hi' : 'en')}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-bg-natural border border-border-natural text-[8px] font-black uppercase tracking-widest text-primary-natural hover:bg-primary-natural hover:text-white transition-colors"
                >
                  <Globe size={10} />
                  {language === 'en' ? 'English' : 'HINDI'}
                </button>
                <button 
                  onClick={() => setTtsEnabled(!ttsEnabled)}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-bg-natural border border-border-natural text-[8px] font-black uppercase tracking-widest text-primary-natural"
                >
                  {ttsEnabled ? <Volume2 size={10} /> : <VolumeX size={10} />}
                  Voice
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 bg-bg-natural/30 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("flex flex-col gap-1", msg.role === 'user' ? "items-start" : "items-end")}
            >
              <span className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] opacity-30 mx-3">
                {msg.role === 'user' ? 'Me' : 'Netra'}
              </span>
              <div className={cn(
                "px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-[2rem] text-xs md:text-sm leading-relaxed max-w-[90%] md:max-w-[85%]",
                msg.role === 'user' 
                  ? "bg-white border border-border-natural shadow-sm text-primary-natural" 
                  : "bg-primary-natural text-white shadow-lg"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-2 mx-4 text-primary-natural/40">
              <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-primary-natural rounded-full animate-bounce" />
              <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-primary-natural rounded-full animate-bounce delay-75" />
              <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-primary-natural rounded-full animate-bounce delay-150" />
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 md:p-6 bg-card-natural border-t border-border-natural">
        <form onSubmit={onSend} className="flex gap-2 md:gap-4">
          <button 
            type="button"
            onClick={toggleListening}
            className={cn(
              "w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl transition-all shrink-0 flex items-center justify-center",
              isListening ? "bg-danger-natural text-white animate-pulse" : "bg-bg-natural text-primary-natural border border-border-natural"
            )}
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Listening..." : language === 'en' ? "What's on your mind?" : "आप क्या सोच रहे हैं?"}
            className="flex-1 bg-bg-natural border border-border-natural rounded-xl md:rounded-2xl px-4 md:px-8 text-xs md:text-sm outline-none font-sans focus:border-primary-natural transition-colors"
          />
          <button type="submit" className="w-10 h-10 md:w-12 md:h-12 bg-primary-natural text-white rounded-xl md:rounded-2xl shrink-0 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"><Send size={16} /></button>
        </form>
      </div>
    </div>
  );
};
