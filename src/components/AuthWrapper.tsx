import React, { useEffect, useState } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User } from 'firebase/auth';
import { LogIn, PenLine } from 'lucide-react';
import { motion } from 'motion/react';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(u === null && loading ? true : false); // Only keep loading true if we haven't checked yet
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-paper-50 font-sans">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-2 border-ink-900 border-t-echo-copper rounded-full shadow-sm"
        />
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.4em] text-ink-700 animate-pulse">Drafting the Soul...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-paper-50 p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-2xl p-12 shadow-2xl border border-paper-100 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="text-4xl font-bold tracking-tight text-ink-900">Ink</span>
            <div className="relative flex items-center justify-center">
               <PenLine className="text-echo-copper" size={32} strokeWidth={2.5} />
            </div>
            <span className="text-4xl font-bold tracking-tight text-echo-copper">lots</span>
          </div>
          <p className="text-sm text-gray-500 mb-10 leading-relaxed font-serif italic text-balance">"At night, the real work begins. Your soul is safe in the dark factory of words."</p>
          
          <button 
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-ink-900 text-white py-4 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-xl shadow-ink-900/10 active:scale-95"
          >
            <LogIn size={18} />
            Enter the Dark Factory
          </button>
          
          <div className="mt-12 pt-8 border-t border-paper-50">
             <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-relaxed">
              Sister project of EchoInk Blog Team.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
