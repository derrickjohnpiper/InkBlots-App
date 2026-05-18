import React, { useState } from 'react';
import Layout from './components/Layout';
import Feed from './components/Feed';
import Challenges from './components/Challenges';
import ChatView from './components/ChatView';
import CalendarView from './components/CalendarView';
import Profile from './components/Profile';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Feed />;
      case 'challenges': return <Challenges />;
      case 'profile': return <Profile />;
      case 'calendar': return <CalendarView />;
      case 'chat': return <ChatView />;
      default: return <Feed />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
