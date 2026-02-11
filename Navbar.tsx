
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { auth } from '../services/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Menu, X, LogOut, ChevronDown, Newspaper, Home, Shield, Cpu, Activity, Signal } from 'lucide-react';

const Navbar: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/5 bg-slate-950/60 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center gap-14">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-xl blur-xl opacity-30 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-2xl transform group-hover:rotate-12 group-hover:scale-105 transition-all duration-500 border border-white/10">
                  <Cpu className="text-white w-7 h-7" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-orbitron font-bold tracking-[0.2em] text-white leading-none">
                  CAMP <span className="text-blue-500">CITIZEN</span>
                </span>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                   <span className="text-[10px] font-orbitron font-bold text-slate-500 tracking-[0.4em] uppercase">SYSTEM: ONLINE</span>
                </div>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-2">
              {[
                { name: 'Bridge', path: '/', icon: Home },
                { name: 'Spectrum', path: '/news', icon: Newspaper },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-widest transition-all duration-300 flex items-center gap-3 group overflow-hidden ${
                    isActive(item.path) ? 'text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon size={16} className={isActive(item.path) ? 'text-blue-500' : 'group-hover:text-blue-400 transition-colors'} />
                  {item.name}
                  {isActive(item.path) && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-500 rounded-full shadow-[0_0_12px_#3b82f6]"></span>
                  )}
                </Link>
              ))}

              <div className="relative" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={() => setIsDropdownOpen(false)}>
                <button 
                  className={`px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-widest transition-all flex items-center gap-3 ${
                    isActive('/quiz') ? 'text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Signal size={16} className={isDropdownOpen ? 'text-blue-400' : 'text-slate-500'} />
                  Fleet Center <ChevronDown size={14} className={`transition-transform duration-500 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`absolute top-full left-0 w-56 mt-2 py-3 bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 origin-top ${isDropdownOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}>
                  <Link to="/quiz" className="flex items-center gap-3 px-5 py-3 text-[11px] text-slate-400 hover:text-white hover:bg-blue-600/20 transition-all font-orbitron font-bold tracking-wider">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div> Recruitment Evaluation
                  </Link>
                  <div className="h-px bg-white/5 mx-3 my-2" />
                  <Link to="/" className="flex items-center gap-3 px-5 py-3 text-[11px] text-slate-400 hover:text-white hover:bg-blue-600/20 transition-all font-orbitron font-bold tracking-wider">
                    <div className="w-1 h-1 bg-slate-700 rounded-full"></div> Fleet Bylaws
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <div className="hidden md:flex items-center gap-8">
                <Link to="/staff" className="relative group p-2.5 hover:bg-white/5 rounded-xl transition-all border border-transparent hover:border-white/5">
                   <div className="absolute -inset-2 bg-blue-500/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all"></div>
                   <Shield size={22} className="relative text-slate-400 group-hover:text-blue-400 transition-colors" />
                </Link>
                <div className="flex flex-col items-end border-l border-white/10 pl-8">
                  <span className="text-[9px] text-slate-600 font-orbitron font-bold tracking-widest uppercase">PILOT_CLEARANCE</span>
                  <span className="text-[13px] text-blue-400 font-orbitron font-bold max-w-[140px] truncate">{user.email?.split('@')[0]}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-3 bg-red-500/5 hover:bg-red-500/20 text-red-500 rounded-xl transition-all border border-red-500/10 group shadow-lg"
                  title="Sever Uplink"
                >
                  <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="group relative px-8 py-3.5 overflow-hidden rounded-2xl bg-blue-600 font-orbitron text-xs font-black text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-500 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 tracking-[0.2em]">TERMINAL ACCESS</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-400/0 via-white/30 to-blue-400/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] ease-in-out"></div>
              </Link>
            )}

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 text-slate-400 hover:text-white bg-white/5 rounded-xl border border-white/10 transition-all active:scale-90"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-slate-950/98 backdrop-blur-3xl border-b border-white/10 transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-6 py-10 space-y-6">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-5 text-slate-300 hover:text-white text-lg font-orbitron font-bold py-3 transition-all tracking-wider">
            <Home size={22} className="text-blue-500" /> Bridge
          </Link>
          <Link to="/news" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-5 text-slate-300 hover:text-white text-lg font-orbitron font-bold py-3 transition-all tracking-wider">
            <Newspaper size={22} className="text-blue-500" /> Spectrum Feed
          </Link>
          <Link to="/quiz" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-5 text-slate-300 hover:text-white text-lg font-orbitron font-bold py-3 transition-all tracking-wider">
            <Cpu size={22} className="text-blue-500" /> Evaluation
          </Link>
          {user && (
            <div className="pt-8 border-t border-white/10 space-y-6">
              <Link to="/staff" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-5 text-blue-400 font-orbitron font-bold py-3 tracking-wider">
                <Shield size={22} /> Command Dashboard
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-5 text-red-500 font-orbitron font-bold py-3 tracking-wider w-full text-left">
                <LogOut size={22} /> Sever Uplink
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
