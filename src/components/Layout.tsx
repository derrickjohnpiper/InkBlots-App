import React from 'react';
import { motion } from 'motion/react';
import { auth } from '../lib/firebase';
import { 
  PenLine, 
  MessageSquare, 
  Calendar, 
  User, 
  Bell, 
  Search,
  BookOpen,
  Trophy,
  Users
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const user = auth.currentUser;
  
  const navItems = [
    { id: 'home', icon: BookOpen, label: 'Home' },
    { id: 'chat', icon: MessageSquare, label: 'Inbox' },
    { id: 'calendar', icon: Calendar, label: 'Meetups' },
    { id: 'challenges', icon: Trophy, label: 'Workshops' },
    { id: 'profile', icon: User, label: 'My Profile' },
  ];

  return (
    <div className="flex h-screen bg-paper-50 overflow-hidden text-ink-900">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-paper-100 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3 mb-6">
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-tight text-ink-900">Ink</span>
            <div className="relative flex items-center justify-center mx-[-1px]">
              <div className="w-[1.5px] h-6 bg-ink-900 absolute top-0"></div>
              <PenLine className="text-echo-copper relative z-10" size={20} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-echo-copper">lots</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
                activeTab === item.id 
                ? 'bg-ink-900 text-white shadow-md' 
                : 'text-ink-700 hover:bg-paper-50 hover:text-ink-900'
              }`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.id === 'chat' && (
                <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 rounded-full font-bold">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 m-4 card bg-gray-50 border-dashed">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Affiliate Feed</p>
          <div className="space-y-2">
            <div className="text-[11px] text-blue-600 font-medium underline leading-tight cursor-pointer hover:text-blue-800 transition-colors">
              EchoInk: Why AI won't replace your soul
            </div>
            <div className="text-[11px] text-blue-600 font-medium underline leading-tight cursor-pointer hover:text-blue-800 transition-colors">
              Writer's Block 101: A Guide
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-paper-100 flex items-center justify-between px-8 shrink-0 z-10 shadow-sm">
          <div className="flex items-center gap-2">
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">InkBlots</span>
             <div className="w-1 h-1 rounded-full bg-gray-300 mx-1"></div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">By EchoInk</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold leading-none">{user?.displayName || 'Sarah Jenkins'}</p>
              <p className="text-[10px] text-gray-500 font-medium mt-1 uppercase tracking-tighter">Writer</p>
            </div>
            <button 
              onClick={() => onTabChange('profile')}
              className="w-10 h-10 rounded-full bg-paper-50 border-2 border-paper-100 overflow-hidden shadow-sm hover:border-echo-copper transition-all"
            >
              <img src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.displayName || 'Sarah'}`} alt="Avatar" className="w-full h-full object-cover" />
            </button>
          </div>
        </header>

        {/* Content View Scrollable */}
        <main className="flex-1 overflow-y-auto p-6 bg-paper-50 custom-scrollbar">
          <div className="max-w-4xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-paper-100 flex items-center justify-around px-2 z-50 shadow-lg">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`p-3 rounded-xl transition-colors ${activeTab === item.id ? 'text-ink-900 bg-paper-50' : 'text-gray-400'}`}
          >
            <item.icon size={22} />
          </button>
        ))}
      </div>
    </div>
  );
}
