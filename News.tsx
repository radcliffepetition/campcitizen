
import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Newspaper, Clock, ExternalLink, Satellite, User, Share2 } from 'lucide-react';
import { NewsPost } from '../types';

const News: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const q = query(collection(db, "news"), orderBy("postedAt", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsPost[];
        setPosts(data);
      } catch (error) {
        console.error("Error loading news transmissions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-white/5 pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md text-blue-400 font-orbitron text-[9px] tracking-[0.2em] uppercase">
            <Satellite size={12} className="animate-pulse" /> Live Spectrum Feed
          </div>
          <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-white uppercase tracking-tighter">
            Fleet <span className="text-blue-500">Comms</span>
          </h1>
          <p className="text-slate-500 text-sm font-inter max-w-md">
            Critical intelligence, system updates, and community highlights broadcasted across the Stanton system.
          </p>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-orbitron text-slate-500 tracking-[0.2em] uppercase">
          <div className="flex flex-col items-end">
            <span>U.E.E Sync: Active</span>
            <span className="text-blue-400">Security Level: Clear</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center">
             <Newspaper className="text-blue-500" size={24} />
          </div>
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-slate-900/40 border border-white/5 h-[400px] rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article 
              key={post.id} 
              className="group relative flex flex-col bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-blue-500/30 rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-2xl"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={`https://picsum.photos/seed/${post.id}/600/400`} 
                  alt="Broadcast visual" 
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-700"
                />
                <div className="absolute top-4 right-4 z-20">
                   <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-[9px] font-orbitron text-blue-400 border border-white/10 tracking-widest uppercase">
                     Transmission
                   </span>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col space-y-4">
                <div className="flex items-center gap-4 text-slate-500 text-[9px] font-orbitron uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {post.postedAt?.toDate().toLocaleDateString()}</span>
                  <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
                  <span className="flex items-center gap-1.5"><User size={12} /> Command</span>
                </div>
                
                <h2 className="text-xl font-orbitron font-bold text-white group-hover:text-blue-400 transition-colors leading-tight line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-slate-400 text-sm leading-relaxed font-inter line-clamp-3 flex-1">
                  {post.content}
                </p>
                
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <button className="flex items-center gap-2 text-blue-500 font-orbitron text-[10px] font-bold tracking-widest hover:text-blue-400 transition-colors">
                    READ LOG <ExternalLink size={12} />
                  </button>
                  <button className="text-slate-600 hover:text-white transition-colors">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/10">
          <Satellite size={48} className="text-slate-800 mx-auto mb-6 opacity-40" />
          <h3 className="text-2xl font-orbitron font-bold text-slate-600 uppercase tracking-tighter">No Active Transmissions</h3>
          <p className="text-slate-700 font-inter text-sm mt-2">The Spectrum feed is currently quiet. Check back for fleet orders.</p>
        </div>
      )}
    </div>
  );
};

export default News;
