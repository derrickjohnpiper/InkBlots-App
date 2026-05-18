import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Eye, EyeOff, Sparkles } from 'lucide-react';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface EditorProps {
  isOpen: boolean;
  onClose: () => void;
  prompt: string;
  challengeId: string;
}

export default function Editor({ isOpen, onClose, prompt, challengeId }: EditorProps) {
  const [content, setContent] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!auth.currentUser) return;
    setIsSubmitting(true);
    
    try {
      await addDoc(collection(db, 'submissions'), {
        id: crypto.randomUUID(),
        userId: auth.currentUser.uid,
        userName: auth.currentUser.displayName,
        userAvatar: auth.currentUser.photoURL,
        promptId: prompt, // Using prompt text as ID for simplicity in this demo
        challengeId: challengeId,
        content: content,
        isVisible: isVisible,
        createdAt: serverTimestamp()
      });
      
      setIsSubmitting(false);
      onClose();
      alert("Submission saved! " + (isVisible ? "Everyone can now see your soul." : "It remains your private secret."));
    } catch (error) {
      console.error("Submission failed:", error);
      setIsSubmitting(false);
      alert("Failed to save your submission. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-xl shadow-2xl overflow-hidden flex flex-col h-[85vh] border border-paper-100"
          >
            {/* Header */}
            <div className="p-6 border-b border-paper-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-ink-900 rounded flex items-center justify-center text-white">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink-900">Chief AI Editor</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-0.5">Drafting Session</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-paper-50 rounded-full transition-colors text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Prompt Banner */}
            <div className="px-10 py-8 bg-white border-b border-paper-100">
              <p className="text-[10px] font-bold uppercase text-paper-accent tracking-[0.3em] mb-3">Topic / Silence</p>
              <h2 className="text-2xl font-serif font-light text-ink-900 italic leading-relaxed">“{prompt}”</h2>
            </div>

            {/* Editor Area */}
            <div className="flex-1 p-10 flex flex-col bg-[#FDFBF7]">
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Pour your soul here..."
                className="flex-1 w-full resize-none border-none focus:ring-0 text-xl font-serif leading-relaxed text-ink-800 custom-scrollbar bg-transparent"
              />
            </div>

            {/* Footer */}
            <div className="p-6 bg-white border-t border-paper-100 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Visible to Challenge</span>
                   <div 
                    onClick={() => setIsVisible(!isVisible)}
                    className={`h-5 w-10 rounded-full relative cursor-pointer transition-colors ${isVisible ? 'bg-green-500' : 'bg-gray-200'}`}
                   >
                     <div className={`h-4 w-4 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${isVisible ? 'right-0.5' : 'left-0.5'}`}></div>
                   </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">{content.length} characters</span>
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting || content.length < 5}
                  className="flex items-center gap-2 px-10 py-2.5 bg-ink-900 text-white rounded-lg font-bold text-sm shadow-lg shadow-ink-900/10 hover:bg-black transition-all disabled:opacity-30"
                >
                  {isSubmitting ? "Saving..." : <><Send size={16} /> Submit</>}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
