
import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
// Added CheckCircle to imports
import { Shield, Check, X, Mail, Filter, AlertCircle, Clock, Database, CheckCircle } from 'lucide-react';
import { QuizSubmission } from '../types';

declare const emailjs: any;

const StaffReview: React.FC = () => {
  const [submissions, setSubmissions] = useState<QuizSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthorized(true);
        fetchSubmissions();
      } else {
        setIsAuthorized(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const q = query(collection(db, "quizSubmissions"), where("approved", "==", false));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as QuizSubmission[];
      setSubmissions(data.sort((a, b) => (b.submittedAt?.seconds || 0) - (a.submittedAt?.seconds || 0)));
    } catch (error) {
      console.error("Error fetching submissions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (sub: QuizSubmission) => {
    if (!sub.id) return;
    try {
      // Logic for Email is maintained from original
      await emailjs.send(
        "service_h1n8cxl",
        "template_gx4hm3f",
        { to_email: sub.email },
        "rK3VxKe5ekdl_Tg0u"
      );

      await updateDoc(doc(db, "quizSubmissions", sub.id), { approved: true });
      setSubmissions(prev => prev.filter(s => s.id !== sub.id));
    } catch (error) {
      console.error("Approval flow failed:", error);
      alert("Error sending approval email. Database updated but relay failed.");
      // Even if email fails, we likely want to mark as processed if the DB updated. 
      // But keeping original behavior of alert for visibility.
    }
  };

  const handleDeny = async (id: string) => {
    try {
      await updateDoc(doc(db, "quizSubmissions", id), { approved: true });
      setSubmissions(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error("Error denying submission:", error);
    }
  };

  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center p-6 pt-32">
        <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-8 border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
          <Shield size={48} className="text-red-500 animate-pulse" />
        </div>
        <h1 className="text-5xl font-orbitron font-bold text-white mb-4 uppercase tracking-tighter">Security Alert</h1>
        <p className="text-slate-500 mb-10 max-w-sm font-inter">Unauthorized access detected. This terminal is reserved for Fleet Command officers.</p>
        <button 
          onClick={() => window.location.hash = '#/login'}
          className="bg-blue-600 hover:bg-blue-500 px-12 py-4 rounded-2xl font-orbitron text-white font-bold transition-all shadow-xl active:scale-95"
        >
          AUTHENTICATE PROTOCOL
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 border-b border-white/5 pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-indigo-400 font-orbitron text-[9px] tracking-[0.2em] uppercase">
            <Database size={12} /> Database: Connected
          </div>
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold text-white uppercase tracking-tighter">Fleet Command</h1>
          <p className="text-slate-500 text-sm font-inter max-w-md">Officer Dashboard for recruit evaluation and mobilization protocols.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest">Pending Syncs</span>
                <span className="text-2xl font-orbitron font-bold text-blue-500">{submissions.length}</span>
              </div>
              <div className="w-px h-10 bg-white/5"></div>
              <div className="flex flex-col">
                <span className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest">System Load</span>
                <span className="text-sm font-orbitron text-green-500">Optimal</span>
              </div>
           </div>
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-slate-900/40 h-80 rounded-[2.5rem] animate-pulse" />
          ))}
        </div>
      ) : submissions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {submissions.map((sub) => (
            <div key={sub.id} className="group relative bg-slate-900/40 backdrop-blur-2xl border border-white/5 hover:border-blue-500/20 rounded-[2.5rem] p-8 flex flex-col justify-between transition-all duration-500 shadow-2xl">
              <div className="absolute top-0 right-10 w-20 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
              
              <div className="space-y-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-950 rounded-2xl border border-white/5 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Mail size={22} />
                    </div>
                    <div>
                      <p className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest mb-1">Candidate ID</p>
                      <p className="text-white font-orbitron font-bold text-lg truncate max-w-[240px]">{sub.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-[9px] font-orbitron text-slate-600 mb-1">
                      <Clock size={12} /> {sub.submittedAt?.toDate().toLocaleString().split(',')[0]}
                    </div>
                    <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[8px] font-orbitron rounded border border-blue-500/20">PENDING EVAL</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 max-h-[300px] overflow-y-auto pr-3 custom-scrollbar">
                  {sub.responses.map((resp, i) => (
                    <div key={i} className="p-5 bg-slate-950/40 rounded-2xl border border-white/5 space-y-2 hover:bg-slate-950/60 transition-colors">
                      <p className="text-[10px] font-orbitron font-bold text-blue-500 uppercase flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div> {resp.question}
                      </p>
                      <p className="text-sm text-slate-400 font-inter leading-relaxed italic">"{resp.answer}"</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button 
                  onClick={() => handleApprove(sub)}
                  className="flex-1 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white border border-green-600/30 py-4 rounded-2xl flex items-center justify-center gap-3 font-orbitron font-bold text-xs transition-all shadow-lg shadow-green-900/5 active:scale-95"
                >
                  <Check size={18} /> APPROVE CITIZEN
                </button>
                <button 
                  onClick={() => handleDeny(sub.id!)}
                  className="w-14 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-600/30 py-4 rounded-2xl flex items-center justify-center transition-all active:scale-95"
                  title="Dismiss Application"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-40 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/10 flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-950 rounded-3xl flex items-center justify-center border border-white/5 mb-6 text-slate-800">
            <CheckCircle size={40} />
          </div>
          <h3 className="text-3xl font-orbitron font-bold text-slate-700 uppercase tracking-tighter">Queue Empty</h3>
          <p className="text-slate-800 font-orbitron text-[10px] mt-2 tracking-[0.3em] uppercase">All planetary applications processed.</p>
        </div>
      )}
    </div>
  );
};

export default StaffReview;
