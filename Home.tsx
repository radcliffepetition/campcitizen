
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Rocket, Users, ShieldCheck, MapPin, Target, Zap, Cpu, Activity, Radar, ArrowRight, Crosshair } from 'lucide-react';

const Home: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isScanned, setIsScanned] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const scanTimer = setTimeout(() => setIsScanned(true), 500);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(scanTimer);
    };
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center px-4 relative overflow-hidden">
        {/* Animated HUD Overlay */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-7xl h-[85%] border border-blue-500/5 rounded-[4rem] pointer-events-none hidden md:block transition-transform duration-500 ease-out"
          style={{ transform: `translate(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px))` }}
        >
          {/* Corner HUD Brackets */}
          <div className="absolute top-12 left-12 w-24 h-24 border-t border-l border-blue-500/20 rounded-tl-[2rem]"></div>
          <div className="absolute top-12 right-12 w-24 h-24 border-t border-r border-blue-500/20 rounded-tr-[2rem]"></div>
          <div className="absolute bottom-12 left-12 w-24 h-24 border-b border-l border-blue-500/20 rounded-bl-[2rem]"></div>
          <div className="absolute bottom-12 right-12 w-24 h-24 border-b border-r border-blue-500/20 rounded-br-[2rem]"></div>
          
          {/* Scanning Line HUD */}
          <div className={`absolute left-0 right-0 h-px bg-blue-500/20 transition-all duration-[3s] linear infinite ${isScanned ? 'animate-[scanner_4s_infinite]' : 'top-0 opacity-0'}`}>
            <div className="absolute right-0 top-[-20px] bg-blue-500/10 px-3 py-1 text-[8px] font-orbitron text-blue-400 tracking-widest border-r border-blue-500/40">
              SCANNING_SURFACE_GRID
            </div>
          </div>
          
          {/* Telemetry HUD Left */}
          <div className="absolute top-1/4 left-16 space-y-6 opacity-20 group">
             <div className="flex items-center gap-3 text-[9px] font-orbitron text-blue-400">
                <Activity size={12} className="animate-pulse" /> SYSTEM_VITALITY: 98.4%
             </div>
             <div className="flex items-center gap-3 text-[9px] font-orbitron text-blue-400">
                <Radar size={12} className="animate-spin-slow" /> ACTIVE_SCANS: 42
             </div>
             <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500/40 w-2/3 animate-[loading_2s_infinite]"></div>
             </div>
          </div>

          {/* Telemetry HUD Right */}
          <div className="absolute top-1/4 right-16 space-y-4 opacity-20 text-right">
             <div className="text-[9px] font-orbitron text-blue-400">COORD_X: {Math.floor(mousePos.x * 100)}</div>
             <div className="text-[9px] font-orbitron text-blue-400">COORD_Y: {Math.floor(mousePos.y * 100)}</div>
             <div className="text-[9px] font-orbitron text-blue-400 tracking-[0.2em]">UEE_ENCRYPTION_ACTIVE</div>
          </div>
        </div>

        <div className="text-center z-10 space-y-12 max-w-6xl px-4 animate-[fadeIn_1s_ease-out]">
          <div className="inline-flex items-center gap-4 px-6 py-2 bg-blue-500/5 border border-blue-500/20 rounded-full text-blue-400 font-orbitron text-[10px] tracking-[0.4em] uppercase mb-4 shadow-[0_0_30px_rgba(59,130,246,0.05)] hover:bg-blue-500/10 transition-colors cursor-default">
            <Crosshair size={14} className="animate-pulse" />
            <span>Link Established • Stanton Node</span>
          </div>
          
          <h1 className="text-7xl md:text-[11rem] font-orbitron font-extrabold tracking-tighter leading-none select-none relative">
            CHART THE<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-blue-400 via-indigo-400 to-cyan-500 filter drop-shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:drop-shadow-[0_0_50px_rgba(59,130,246,0.6)] transition-all duration-700">
              EXPANSE
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-inter max-w-3xl mx-auto leading-relaxed opacity-80 backdrop-blur-sm">
            Camp Citizen is the premier gateway for Stanton pioneers. Join an elite cadre 
            dedicated to conquering the black and securing galactic prosperity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16">
            <Link 
              to="/quiz" 
              className="group relative w-full sm:w-auto px-20 py-7 bg-blue-600 hover:bg-blue-500 text-white font-orbitron font-bold rounded-2xl transition-all shadow-[0_0_50px_rgba(37,99,235,0.4)] hover:shadow-[0_0_70px_rgba(37,99,235,0.7)] active:scale-95 overflow-hidden flex items-center justify-center gap-4"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-100%] group-hover:translate-x-[100%] duration-[1.5s] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <span className="tracking-[0.2em]">ENLIST NOW</span>
              <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link 
              to="/news" 
              className="w-full sm:w-auto px-20 py-7 bg-slate-900/40 hover:bg-slate-800/60 border border-white/10 text-white font-orbitron font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 backdrop-blur-2xl group flex items-center justify-center gap-4"
            >
              COMM_LINK <Target size={20} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-12 animate-bounce cursor-pointer flex flex-col items-center gap-3 opacity-30 hover:opacity-100 transition-all duration-500">
          <span className="text-[10px] font-orbitron text-slate-500 uppercase tracking-[0.5em]">Initialize Descent</span>
          <ChevronDown size={32} className="text-blue-500" />
        </div>
      </section>

      {/* Operations Grid */}
      <section className="py-40 px-6 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-28 space-y-6">
            <div className="w-1 h-20 bg-gradient-to-b from-blue-600 to-transparent"></div>
            <h2 className="text-5xl md:text-6xl font-orbitron font-bold text-white uppercase tracking-tight text-center">Fleet Protocol</h2>
            <p className="text-slate-500 font-orbitron text-xs tracking-[0.6em] uppercase">Tactical Support Network</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Rocket, label: 'Ship Logistics', desc: 'Premium loaner vessels and specialized hardware packages for new recruits.', color: 'blue' },
              { icon: ShieldCheck, label: 'Security Ops', desc: 'Hardened tactical training and synchronized fleet protection protocols.', color: 'indigo' },
              { icon: MapPin, label: 'Wayfinding', desc: 'Optimized jump point tracking and deep-space navigational charts.', color: 'cyan' },
              { icon: Users, label: 'Citizen Hub', desc: 'A vast brotherhood of veteran pilots sharing tactical intelligence.', color: 'blue' }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group relative p-10 rounded-[3rem] bg-slate-900/20 border border-white/5 hover:border-blue-500/50 transition-all duration-700 hover:-translate-y-4 backdrop-blur-xl overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative w-20 h-20 bg-slate-950 rounded-3xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-blue-500/40 group-hover:scale-110 transition-all duration-500 transform group-hover:rotate-6 shadow-xl">
                  <feature.icon className="text-blue-500 group-hover:text-blue-400 transition-colors" size={36} />
                </div>
                <h3 className="text-2xl font-orbitron font-bold text-white mb-4 group-hover:text-blue-400 transition-colors tracking-tight">{feature.label}</h3>
                <p className="text-slate-400 text-base leading-relaxed font-inter">{feature.desc}</p>
                
                {/* Data Node Accent */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-40 transition-opacity">
                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scanner {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Home;
