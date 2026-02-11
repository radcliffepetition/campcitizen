
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { CheckCircle, AlertCircle, Rocket, Send, ArrowRight, ShieldCheck } from 'lucide-react';
import { QuizResponse } from '../types';

const questions = [
  { text: "When did you join the verse?", answers: ["Golden Age (Before 2020)", "Expansion Era (2020–2022)", "New Frontier (Recently)", "Non-Citizen"], written: false },
  { text: "What is your primary focus?", answers: ["Combat Pilot", "Merchant Logistics", "Medical Relief", "Exploration"], written: false },
  { text: "Describe your intent for joining Camp Citizen.", written: true },
  { text: "Any specific skills or certifications (IRL or In-Game)?", written: true }
];

const Quiz: React.FC = () => {
  const [email, setEmail] = useState(localStorage.getItem('quizEmail') || '');
  const [step, setStep] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [writtenAnswer, setWrittenAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    localStorage.setItem('quizEmail', email);
    setStep(1);
  };

  const handleStart = () => {
    setStep(2);
  };

  const handleAnswer = (ans: string) => {
    if (!ans.trim()) return;

    const newResponses = [...responses, { 
      question: questions[currentQuestion].text, 
      answer: ans 
    }];
    setResponses(newResponses);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setWrittenAnswer('');
    } else {
      finishQuiz(newResponses);
    }
  };

  const finishQuiz = async (finalResponses: QuizResponse[]) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "quizSubmissions"), {
        email,
        responses: finalResponses,
        approved: false,
        submittedAt: serverTimestamp()
      });
      setIsSubmitted(true);
      setStep(3);
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Something went wrong during submission. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentQuestion + (step === 3 ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 pt-32 pb-20">
      <div className="w-full max-w-2xl relative">
        {/* Animated Background Decoration */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>

        <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Top Progress Visual */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-950">
            <div 
              className="h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] transition-all duration-700 ease-out"
              style={{ width: `${step < 2 ? 0 : progress}%` }}
            />
          </div>

          {/* Step 0: Authentication */}
          {step === 0 && (
            <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center border border-blue-500/20 shadow-inner">
                  <ShieldCheck className="text-blue-500" size={40} />
                </div>
                <div className="space-y-1">
                  <h1 className="text-4xl font-orbitron font-bold text-white tracking-tight uppercase">Pilot Registry</h1>
                  <p className="text-slate-500 font-inter text-sm max-w-xs mx-auto">Initialize your recruitment record with a secure communication link.</p>
                </div>
              </div>
              
              <form onSubmit={handleSaveEmail} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-orbitron text-slate-400 tracking-[0.3em] uppercase ml-1">Universal Email ID</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="citizen@uee.navy"
                    required
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all font-inter text-lg"
                  />
                </div>
                <button type="submit" className="group w-full bg-blue-600 hover:bg-blue-500 text-white font-orbitron font-bold py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3">
                  INITIALIZE PROFILE <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          )}

          {/* Step 1: Pre-Flight */}
          {step === 1 && (
            <div className="space-y-8 text-center animate-[fadeIn_0.5s_ease-out]">
              <div className="w-20 h-20 bg-yellow-500/10 rounded-3xl flex items-center justify-center border border-yellow-500/20 mx-auto">
                <AlertCircle className="text-yellow-500" size={40} />
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-orbitron font-bold text-white uppercase">Pre-Flight Notice</h1>
                <p className="text-slate-400 font-inter leading-relaxed max-w-md mx-auto">
                  Recruitment is a multi-stage process. Please provide accurate details for our fleet analysts. 
                  Your submission will be reviewed by Command.
                </p>
              </div>
              <button 
                onClick={handleStart}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-orbitron font-bold py-5 rounded-2xl transition-all shadow-xl"
              >
                BEGIN EVALUATION
              </button>
            </div>
          )}

          {/* Step 2: Evaluation */}
          {step === 2 && !isSubmitted && (
            <div className="space-y-10 animate-[fadeIn_0.5s_ease-out]">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="text-[10px] font-orbitron text-blue-400 font-bold tracking-[0.3em] uppercase">Stage {currentQuestion + 1} of {questions.length}</p>
                  <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white leading-tight">
                    {questions[currentQuestion].text}
                  </h2>
                </div>
                <Rocket size={32} className="text-blue-500/40" />
              </div>

              <div className="space-y-4">
                {questions[currentQuestion].written ? (
                  <div className="space-y-5">
                    <textarea
                      value={writtenAnswer}
                      onChange={(e) => setWrittenAnswer(e.target.value)}
                      placeholder="Transmission starts here..."
                      className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-6 text-white min-h-[180px] focus:outline-none focus:border-blue-500 transition-all font-inter leading-relaxed"
                    />
                    <button 
                      onClick={() => handleAnswer(writtenAnswer)}
                      disabled={!writtenAnswer.trim() || isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-orbitron font-bold py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? 'UPLOADING DATA...' : 'SEND RESPONSE'} <Send size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {questions[currentQuestion].answers?.map((ans, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(ans)}
                        className="group relative w-full text-left bg-slate-950/40 hover:bg-blue-600/10 border border-white/5 hover:border-blue-500/50 p-6 rounded-2xl text-slate-400 hover:text-white transition-all flex items-center justify-between"
                      >
                        <span className="font-orbitron text-sm md:text-base">{ans}</span>
                        <div className="w-6 h-6 rounded-lg border-2 border-slate-700 group-hover:border-blue-500 transition-colors flex items-center justify-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="space-y-8 text-center animate-[fadeIn_0.5s_ease-out]">
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20 mx-auto shadow-[0_0_30px_rgba(34,197,94,0.1)]">
                <CheckCircle className="text-green-500" size={48} />
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-orbitron font-bold text-white uppercase tracking-tight">Data Logged</h1>
                <p className="text-slate-400 font-inter leading-relaxed max-w-md mx-auto">
                  Your recruitment profile has been successfully uploaded to the UEE network. 
                  Check your console <span className="text-blue-400 font-bold">{email}</span> for 
                  incoming fleet commands.
                </p>
              </div>
              <button 
                onClick={() => window.location.hash = '#/'}
                className="w-full bg-slate-950 border border-white/10 hover:bg-slate-900 text-white font-orbitron font-bold py-5 rounded-2xl transition-all"
              >
                RETURN TO BRIDGE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
