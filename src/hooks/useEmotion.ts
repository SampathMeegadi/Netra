import React, { useState, useEffect, useRef } from 'react';
import { detectEmotion } from '@/src/services/geminiService';
import { Emotion, Sentiment } from '@/src/types';
import apiClient from '@/src/services/apiClient';

export function useEmotion(videoRef: React.RefObject<HTMLVideoElement | null>, canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const [emotion, setEmotion] = useState<Emotion>('neutral');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyze = async () => {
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

      // Simulate Audio Sentiment based on Vision Detection for demo consistency
      let simulatedSentiment: Sentiment = 'calm';
      if (detected === 'stressed') simulatedSentiment = 'agitated';
      if (detected === 'happy') simulatedSentiment = 'positive';

      // Sync data to backend
      try {
        await Promise.all([
          apiClient.post('/update-emotion', { emotion: detected }),
          apiClient.post('/update-sentiment', { sentiment: simulatedSentiment })
        ]);
      } catch (err) {
        console.warn('Backend sync failed', err);
      }

      if (detected === 'stressed') {
        try {
          await apiClient.post('/alert', {
            type: 'Emotional Distress',
            message: 'High stress levels detected via camera feed.',
            severity: 'high'
          });
        } catch (err) {
          console.error('Alert trigger failed', err);
        }
      }
    }
    setIsAnalyzing(false);
  };

  useEffect(() => {
    const interval = setInterval(analyze, 45000); // 45s interval to conserve quota
    return () => clearInterval(interval);
  }, []);

  return { emotion, isAnalyzing, triggerAnalysis: analyze };
}
