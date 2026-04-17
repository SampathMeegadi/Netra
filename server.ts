import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Mock data store for the hackathon
  let riskHistory: any[] = [];
  let alerts: any[] = [];
  let currentVitals = {
    heartRate: 72,
    bloodPressure: "120/80",
    lastMovement: new Date().toISOString(),
  };
  let currentEmotion = 'neutral';
  let currentSentiment = 'calm';

  const behaviourPatterns = [
    { day: 'Mon', activity: 65, sleep: 7.5 },
    { day: 'Tue', activity: 40, sleep: 6.2 },
    { day: 'Wed', activity: 85, sleep: 8.0 },
    { day: 'Thu', activity: 55, sleep: 7.1 },
    { day: 'Fri', activity: 70, sleep: 7.8 },
  ];

  function calculateRiskAnalysis(vitals: any, emotion: string, sentiment: string) {
    let score = 0;

    // 1. Emotion Weight (20%)
    const emotionScores: Record<string, number> = { 
      'happy': 0, 
      'neutral': 10, 
      'sad': 50, 
      'stressed': 100 
    };
    score += (emotionScores[emotion] || 10) * 0.2;

    // 2. Audio Sentiment (10%)
    const sentimentScores: Record<string, number> = {
      'positive': 0,
      'calm': 10,
      'agitated': 60,
      'distressed': 100
    };
    score += (sentimentScores[sentiment] || 10) * 0.1;

    // 3. Inactivity Weight (40%)
    const lastActive = new Date(vitals.lastMovement).getTime();
    const minutesInactive = (Date.now() - lastActive) / (1000 * 60);
    const inactivityScore = Math.min((minutesInactive / 180) * 100, 100);
    score += inactivityScore * 0.4;

    // 4. Vitals Deviation (30%)
    const hrDiv = Math.abs(vitals.heartRate - 72);
    const systolic = parseInt(vitals.bloodPressure.split('/')[0]) || 120;
    const bpDiv = Math.abs(systolic - 120);
    const vitalsScore = Math.min(((hrDiv + bpDiv) / 40) * 100, 100);
    score += vitalsScore * 0.3;

    const roundedScore = Math.round(score);
    
    let level = 'low';
    let reasons: string[] = [];
    let actions: string[] = [];
    let insights: any[] = [];

    // Perception Layer Insights
    if (emotion === 'stressed' || sentiment === 'distressed') {
      insights.push({
        title: 'Emotional Turbulance',
        description: 'Multi-modal analysis confirms high distress via facial micro-expressions and vocal jitter.',
        confidence: 0.94,
        layer: 'perception'
      });
    }

    // Reasoning Layer Insights
    if (roundedScore > 50) {
      insights.push({
        title: 'Cluster Risk Detected',
        description: 'Co-occurrence of inactivity and elevated vitals suggests physiological stress.',
        confidence: 0.88,
        layer: 'reasoning'
      });
    }

    // Prediction Layer
    insights.push({
      title: 'Adaptive Learning',
      description: 'System is adjusting to daily rest cycles. Activity usually picks up in 45 mins.',
      confidence: 0.72,
      layer: 'prediction'
    });

    if (emotion === 'stressed') {
      reasons.push('High levels of emotional distress detected via vision analysis.');
      actions.push('Initiate empathetic AI dialogue for de-escalation.');
    } else if (emotion === 'sad') {
      reasons.push('Lowered emotional state observed.');
      actions.push('Schedule a social engagement or AI-led story session.');
    }

    if (minutesInactive > 120) {
      reasons.push(`Prolonged physical inactivity detected (${Math.round(minutesInactive)} minutes).`);
      actions.push('Prompt elder for light mobility exercises or a room change.');
    } 

    if (hrDiv > 20) {
      reasons.push(`Significant heart rate deviation observed (${vitals.heartRate} bpm).`);
      actions.push('Request immediate vitals verification.');
    }

    if (roundedScore > 70) {
      level = 'high';
    } else if (roundedScore > 30) {
      level = 'medium';
    }

    if (reasons.length === 0) {
      reasons.push('Vitals and emotional state are within consistent normal ranges.');
      actions.push('Continue standard background monitoring.');
    }

    const entry = { timestamp: new Date().toISOString(), score: roundedScore };
    riskHistory.push(entry);
    if (riskHistory.length > 50) riskHistory.shift();

    return { 
      score: roundedScore, 
      level, 
      reason: reasons.join(' '), 
      action: actions.join(' '),
      insights,
      prediction: `Model predicts ${roundedScore > 50 ? 'increasing' : 'stable'} risk for the next hour.`
    };
  }

  // Simulation: Drift vitals every few seconds
  setInterval(() => {
    const hrChange = Math.floor(Math.random() * 3) - 1; 
    currentVitals.heartRate = Math.max(60, Math.min(110, currentVitals.heartRate + hrChange));
    
    if (Math.random() > 0.8) {
      const systolic = 110 + Math.floor(Math.random() * 25);
      const diastolic = 70 + Math.floor(Math.random() * 15);
      currentVitals.bloodPressure = `${systolic}/${diastolic}`;
    }
  }, 3000);

  // API Routes
  app.get('/api/status', (req, res) => {
    const analysis = calculateRiskAnalysis(currentVitals, currentEmotion, currentSentiment);
    res.json({
      vitals: currentVitals,
      alerts: alerts.slice(-5).reverse(),
      riskScore: analysis.score,
      analysis: analysis,
      currentEmotion,
      currentSentiment,
      systemStatus: {
        camera: 'online',
        mic: 'online',
        aiEngine: 'active',
        lastSync: new Date().toISOString()
      },
      patterns: behaviourPatterns
    });
  });

  app.post('/api/update-sentiment', (req, res) => {
    currentSentiment = req.body.sentiment || 'calm';
    res.json({ success: true, currentSentiment });
  });

  app.post('/api/update-emotion', (req, res) => {
    currentEmotion = req.body.emotion || 'neutral';
    res.json({ success: true, currentEmotion });
  });

  app.get('/api/history', (req, res) => {
    res.json(riskHistory);
  });

  app.post('/api/update-vitals', (req, res) => {
    currentVitals = { ...currentVitals, ...req.body, lastMovement: new Date().toISOString() };
    res.json({ success: true });
  });

  app.post('/api/alert', (req, res) => {
    const newAlert = {
      id: Date.now(),
      type: req.body.type || 'General',
      message: req.body.message,
      timestamp: new Date().toISOString(),
      severity: req.body.severity || 'medium',
    };
    alerts.push(newAlert);
    res.json(newAlert);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Netra Server running on http://localhost:${PORT}`);
  });
}

startServer();
