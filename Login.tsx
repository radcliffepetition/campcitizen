
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../services/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import { LogIn, ShieldAlert, Fingerprint, Lock, Mail, Globe, Loader2, Copy, CheckCircle2, ExternalLink, Terminal, AlertTriangle } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) navigate('/');
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setErrorCode('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      const code = err.code || 'unknown';
      setErrorCode(code);
      if (code === "auth/user-not-found") setError("Biological profile not found in database.");
      else if (code === "auth/wrong-password") setError("Invalid security clearance code.");
      else setError(`Quantum link interrupted: ${err.message || code}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyDomain = () => {
    const host = window.location.hostname || "localhost";
    navigator.clipboard.writeText(host);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError('');
    setErrorCode('');
    try {
      auth.useDeviceLanguage();
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err: any) {
      console.error("Google Auth Error:", err);
      const code = err.code || (err.message?.includes('unauthorized-domain') ? 'auth/unauthorized-domain' : 'unknown');
      setErrorCode(code);
      
      if (code.includes('unauthorized-domain')) {
        setError("SECURITY PROTOCOL: DOMAIN NOT WHITELISTED");
      } else if (code.includes('popup-closed-by-user')) {
        setError("Handshake cancelled by pilot.");
      } else {
        setError(`Handshake failed: ${err.message || code}`);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const currentHostname = window.location.hostname || "localhost";
  const isUnauthorizedDomain = errorCode.includes('unauthorized-domain') || error.includes('DOMAIN NOT WHITELISTED');

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950/20">
      <div className="w-full max-w-lg animate-[fadeIn_0.5s_ease-out] relative">
        {/* Decorative Background Orbs */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[120px]"></div>

        <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
          {/* Top scanning line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
          
          <div className="text-center mb-10 space-y-4">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-blue-600/20 rounded-2xl blur-xl animate-pulse"></div>
              <div className="relative w-20 h-20 bg-slate-950 rounded-2xl border border-blue-500/30 flex items-center justify-center mx-auto shadow-2xl transform group-hover:scale-105 transition-transform">
                <Fingerprint className="text-blue-500" size={40} />
              </div>
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl font-orbitron font-bold text-white tracking-tighter uppercase">Nexus Access</h1>
              <p className="text-slate-500 text-[10px] font-orbitron tracking-[0.5em] uppercase opacity-70">Handshake Protocol v4.2</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-orbitron font-bold text-slate-400 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                  <Mail size={12} className="text-blue-500/50" /> Identity ID
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading || googleLoading}
                  className="w-full bg-slate-950/60 border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-950 transition-all font-inter placeholder:text-slate-800"
                  placeholder="pilot@uee.gov"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-orbitron font-bold text-slate-400 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                  <Lock size={12} className="text-blue-500/50" /> Secure Code
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading || googleLoading}
                  className="w-full bg-slate-950/60 border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-950 transition-all font-inter placeholder:text-slate-800"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex flex-col gap-4 animate-[shake_0.4s_ease-in-out]">
                <div className="flex items-start gap-4">
                  <div className="bg-red-500/20 p-2 rounded-lg shrink-0">
                    <AlertTriangle size={20} className="text-red-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-red-400 font-bold text-xs uppercase font-orbitron tracking-wider">System Breach / Error</p>
                    <p className="text-slate-300 text-[11px] font-inter leading-relaxed">{error}</p>
                  </div>
                </div>
                
                {isUnauthorizedDomain && (
                  <div className="space-y-4 pt-4 border-t border-red-500/20">
                    <div className="flex items-center gap-2 text-blue-400">
                      <Terminal size={14} />
                      <span className="text-[9px] font-orbitron uppercase tracking-[0.2em] font-bold">White-List Required</span>
                    </div>
                    
                    <div className="bg-black/40 rounded-xl p-4 border border-white/5 space-y-3">
                      <p className="text-[10px] text-slate-400 font-inter">Add this exact hostname to your Firebase "Authorized Domains":</p>
                      <div className="flex items-center gap-3">
                        <code className="flex-1 bg-slate-900 text-blue-400 font-mono text-xs p-3 rounded-lg border border-blue-900/30 overflow-x-auto whitespace-nowrap block min-h-[40px]">
                          {currentHostname}
                        </code>
                        <button 
                          type="button"
                          onClick={handleCopyDomain}
                          className="p-3 bg-blue-600/10 hover:bg-blue-600 hover:text-white rounded-lg transition-all text-blue-400 border border-blue-500/20"
                          title="Copy Hostname"
                        >
                          {copySuccess ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                        </button>
                      </div>
                    </div>

                    <a 
                      href="https://console.firebase.google.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-orbitron uppercase tracking-[0.2em] text-white border border-white/10 transition-all hover:scale-[1.02]"
                    >
                      Access Firebase Console <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="group relative w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-orbitron font-bold py-5 rounded-2xl transition-all shadow-xl hover:shadow-blue-500/40 active:scale-95 flex items-center justify-center gap-3"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em]">Initialize Entry</span>
                  <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/5"></div>
            <span className="text-[10px] font-orbitron text-slate-700 tracking-[0.2em]">EXTERNAL_AUTH</span>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading || googleLoading}
            className="group relative w-full bg-slate-950/50 border border-white/10 hover:border-blue-500/40 text-slate-300 hover:text-white font-orbitron font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-r from-blue-500 to-indigo-500"></div>
            
            {googleLoading ? (
              <Loader2 className="animate-spin text-blue-400" size={20} />
            ) : (
              <>
                <Globe size={20} className="text-blue-400" />
                <span className="tracking-[0.15em]">SECURE GOOGLE LINK</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
