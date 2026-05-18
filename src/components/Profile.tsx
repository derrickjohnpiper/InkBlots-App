import React from 'react';
import { auth } from '../lib/firebase';

export default function Profile() {
  const user = auth.currentUser;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-left">
      <div className="card p-12 relative shadow-sm overflow-hidden">
        {/* Background Accent */}
        <div className="h-32 bg-ink-900 absolute top-0 left-0 right-0"></div>
        
        {/* Profile Info */}
        <div className="relative pt-12 flex flex-col items-center sm:items-end sm:flex-row gap-8 mb-12">
          <div className="w-32 h-32 rounded-xl border-4 border-white bg-white overflow-hidden shadow-lg">
            <img 
              src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.displayName || 'User'}`} 
              alt="Avatar" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-4xl font-bold text-ink-900 tracking-tight">{user?.displayName || 'Adventurous Writer'}</h2>
            <p className="text-paper-accent font-bold text-[10px] uppercase tracking-[0.2em] mt-2">
              Community Member @ InkBlots
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button className="px-6 py-2 bg-white border border-paper-100 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-paper-50 transition-all shadow-sm">
              Edit
            </button>
            <button 
              onClick={() => auth.signOut()}
              className="px-6 py-2 text-red-500 font-bold text-[10px] uppercase tracking-widest hover:underline"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-paper-50">
          <div className="p-6 card bg-paper-50/30 border-dashed text-left">
            <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Weekly Streak</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-ink-900">12</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Days</span>
            </div>
          </div>
          <div className="p-6 card bg-paper-50/30 border-dashed text-left">
            <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Total Pieces</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-ink-900">47</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Entries</span>
            </div>
          </div>
          <div className="p-6 card bg-paper-50/30 border-dashed text-left">
            <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Praises Given</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-ink-900">156</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
