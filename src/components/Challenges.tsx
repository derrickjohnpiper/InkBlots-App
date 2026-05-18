import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Feather, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';
import Editor from './Editor';

const ChallengeCard = ({ title, description, category, participants, icon: Icon, color }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="card p-8 shadow-sm hover:shadow-lg transition-all group cursor-pointer text-left"
    >
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white mb-6 shadow-md`}>
        <Icon size={24} />
      </div>
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper-accent">{category}</span>
        <h3 className="text-xl font-bold text-ink-900 mt-1">{title}</h3>
      </div>
      <p className="text-ink-700 text-sm leading-relaxed mb-8">
        {description}
      </p>
      
      <div className="flex items-center justify-between pt-6 border-t border-paper-100">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + title}`} className="w-7 h-7 rounded-full border-2 border-white ring-1 ring-paper-100" alt="Avatar" />
            ))}
          </div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{participants} Members</span>
        </div>
        <button className="flex items-center gap-2 text-ink-900 font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">
          Join <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export default function Challenges() {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const activePrompt = "Have you ever been in love with someone, but you realize they could never feel the same for you?";

  const challenges = [
    {
      title: "The Poetic Soul",
      description: "A journey through verse. This week, we explore the nuances of love - from the first spark to the lingering echoes of loss.",
      category: "Poetry",
      participants: "128",
      icon: Feather,
      color: "bg-indigo-500"
    },
    {
      title: "Unspoken Chapters",
      description: "Flash fiction that cuts deep. Master the art of saying more with less. This week: 'The Empty Places'.",
      category: "Fiction",
      participants: "84",
      icon: Sparkles,
      color: "bg-emerald-500"
    },
    {
      title: "The Echo Voice",
      description: "Refining the client's voice. Learn to speak directly to an audience while maintaining authenticity and professional warmth.",
      category: "Content Marketing",
      participants: "45",
      icon: FileText,
      color: "bg-echo-copper"
    }
  ];

  return (
    <div className="space-y-12">
      <div className="max-w-2xl text-left">
        <h2 className="text-3xl font-bold text-ink-900 mb-2 uppercase tracking-tight">Workshops & Tracks</h2>
        <p className="text-ink-700 text-lg">Choose a track to commit to this week. You'll receive daily prompts from our Chief-AI-Editor.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {challenges.map((challenge, idx) => (
          <ChallengeCard key={idx} {...challenge} />
        ))}
      </div>

      {/* Active Prompts Section - Clean Minimalism Stylings */}
      <div className="prompt-bg p-10 rounded-2xl relative overflow-hidden text-left shadow-2xl">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] uppercase font-bold text-white/70 tracking-[0.2em]">Daily Prompt from Chief AI Editor</span>
            <span className="text-[10px] text-white/40 italic font-medium">Tuesday / Week 4: Love</span>
          </div>
          
          <h1 className="font-serif text-3xl font-light leading-snug text-white mb-4">
            “{activePrompt}”
          </h1>
          <p className="text-white/60 mb-8 max-w-lg text-sm">Write a brief poem about the silence between two hearts. This window closes in 4 hours.</p>
          
          <div className="flex gap-3">
            <button 
              onClick={() => setIsEditorOpen(true)}
              className="px-8 py-2.5 bg-white text-black font-bold text-sm rounded-lg hover:bg-paper-50 transition-colors"
            >
              Draft Now
            </button>
            <button className="px-8 py-2.5 border border-white/30 text-white font-bold text-sm rounded-lg hover:bg-white/10 transition-colors">
              Save for Later
            </button>
          </div>
        </div>
      </div>

      <Editor 
        isOpen={isEditorOpen} 
        onClose={() => setIsEditorOpen(false)} 
        prompt={activePrompt}
        challengeId="poetry-soul"
      />
    </div>
  );
}
