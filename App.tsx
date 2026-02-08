
import React, { useState, useEffect } from 'react';
import { QUESTIONS, RESULT_PROFILES } from './constants';
import { LeadData, ResultProfile } from './types';
import { 
  ChevronRight, 
  Sparkles,
  Rocket,
  Share2,
  Check,
  TrendingUp,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Components
import QuizCard from './components/QuizCard';
import LeadForm from './components/LeadForm';
import ResultDisplay from './components/ResultDisplay';
import AdminPanel from './components/AdminPanel';

type AppState = 'START' | 'QUIZ' | 'LEAD_CAPTURE' | 'RESULT' | 'ADMIN';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('START');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { text: string; points: number }>>({});
  const [activeLead, setActiveLead] = useState<LeadData | null>(null);
  const [leads, setLeads] = useState<LeadData[]>([]);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [webhookUrl, setWebhookUrl] = useState<string>(() => localStorage.getItem('re_test_webhook') || '');
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const savedLeads = localStorage.getItem('re_test_leads');
    if (savedLeads) setLeads(JSON.parse(savedLeads));
  }, []);

  const totalScore = (Object.values(answers) as { text: string; points: number }[]).reduce((acc, curr) => acc + curr.points, 0);

  const handleLogoClick = () => {
    const newCount = adminClickCount + 1;
    if (newCount >= 5) {
      setState('ADMIN');
      setAdminClickCount(0);
    } else {
      setAdminClickCount(newCount);
      setTimeout(() => setAdminClickCount(0), 2000);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'ADN Inmobiliario',
      text: 'Descubrí tu perfil estratégico hoy.',
      url: window.location.href,
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) { copyToClipboard(); }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleAnswer = (questionId: number, option: { text: string; points: number }) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setState('LEAD_CAPTURE');
    }
  };

  const handleLeadSubmit = async (data: { fullName: string; email: string; whatsapp: string }) => {
    const profile = getProfileByScore(totalScore);
    const newLead: LeadData = {
      ...data,
      score: totalScore,
      profileId: profile.id,
      answers: (Object.entries(answers) as [string, { text: string }][]).reduce((acc, [id, val]) => ({ ...acc, [parseInt(id)]: val.text }), {} as Record<number, string>),
      timestamp: new Date().toISOString()
    };

    const updatedLeads = [newLead, ...leads];
    setLeads(updatedLeads);
    localStorage.setItem('re_test_leads', JSON.stringify(updatedLeads));
    setActiveLead(newLead);
    setState('RESULT');

    if (webhookUrl) {
      try {
        fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newLead)
        });
      } catch (e) { console.error(e); }
    }

    generatePersonalizedAdvice(profile.title, totalScore);
  };

  const generatePersonalizedAdvice = async (profileTitle: string, score: number) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Eres un mentor inmobiliario experto en LATAM. El usuario es un "${profileTitle}". Dale un consejo estratégico de 2 líneas para que aumente su facturación. Tono profesional y directo.`,
      });
      setAiAdvice(response.text || '');
    } catch (e) { console.error(e); }
  };

  const getProfileByScore = (score: number): ResultProfile => {
    return RESULT_PROFILES.find(p => score >= p.range[0] && score <= p.range[1]) || RESULT_PROFILES[0];
  };

  const reset = () => {
    setState('START');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setAiAdvice('');
    setActiveLead(null);
  };

  return (
    <div className="flex-1 flex flex-col relative">
      {/* App Header (Sticky) */}
      <nav className="sticky top-0 left-0 right-0 glass-effect z-50 border-b border-slate-100 py-4 px-6 flex justify-center">
        <div className="w-full max-w-xl flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer active:opacity-70 transition-opacity" onClick={state === 'START' ? handleLogoClick : reset}>
            <div className="bg-slate-950 p-1.5 rounded-lg shadow-lg">
              <Sparkles className="text-emerald-400 w-4 h-4" />
            </div>
            <span className="font-extrabold text-slate-950 text-base tracking-tighter">ADN Inmobiliario</span>
          </div>
          
          {state !== 'QUIZ' && (
            <button onClick={handleShare} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 active:scale-90 transition-all">
              <Share2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.12)] border border-white overflow-hidden my-6">
          
          {state === 'START' && (
            <div className="p-8 md:p-14 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-slate-950 text-white mb-8 shadow-xl relative mx-auto">
                <Rocket className="w-8 h-8" />
                <div className="absolute -top-1 -right-1 bg-emerald-500 p-1.5 rounded-lg">
                  <TrendingUp className="w-3 h-3 text-white" />
                </div>
              </div>
              
              <h1 className="text-4xl font-black text-slate-950 mb-4 leading-tight tracking-tight">
                Mide tu ADN Estratégico
              </h1>
              
              <p className="text-slate-500 text-base mb-10 max-w-xs mx-auto leading-relaxed font-medium">
                Descubre hoy mismo tu perfil de agente y recibe tu hoja de ruta para escalar.
              </p>
              
              <div className="space-y-2.5 mb-10 text-left max-w-sm mx-auto">
                {['Diagnóstico Preciso', 'Hoja de Ruta de Escalamiento', 'Nota del Mentor IA'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">{item}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setState('QUIZ')}
                className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-lg hover:bg-slate-900 transition-all shadow-xl flex items-center justify-center gap-2 active:scale-[0.97]"
              >
                Comenzar Ahora
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-slate-300">
                <Lock className="w-3 h-3" />
                <span className="text-[9px] font-black uppercase tracking-[0.2em]">100% Confidencial</span>
              </div>
            </div>
          )}

          {state === 'QUIZ' && (
            <QuizCard 
              question={QUESTIONS[currentQuestionIndex]} 
              onAnswer={handleAnswer}
              current={currentQuestionIndex + 1}
              total={QUESTIONS.length}
              onBack={() => currentQuestionIndex > 0 ? setCurrentQuestionIndex(p => p - 1) : setState('START')}
            />
          )}

          {state === 'LEAD_CAPTURE' && <LeadForm onSubmit={handleLeadSubmit} />}

          {state === 'RESULT' && activeLead && (
            <ResultDisplay 
              profile={getProfileByScore(totalScore)} 
              score={totalScore} 
              onRestart={reset}
              aiAdvice={aiAdvice}
              leadName={activeLead.fullName}
              onShare={handleShare}
            />
          )}

          {state === 'ADMIN' && (
            <AdminPanel 
              leads={leads} 
              onClose={() => setState('START')} 
              webhookUrl={webhookUrl}
              onSaveWebhook={(url) => { setWebhookUrl(url); localStorage.setItem('re_test_webhook', url); }}
            />
          )}
        </div>
      </main>

      {/* Toast Feedback */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-bold">Enlace copiado correctamente</span>
        </div>
      )}

      <footer className="py-6 text-center mt-auto">
        <p className="text-slate-300 text-[9px] uppercase tracking-[0.5em] font-black">
          © 2026 ADN INMOBILIARIO
        </p>
      </footer>
    </div>
  );
};

export default App;
