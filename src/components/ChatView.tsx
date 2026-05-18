import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';

interface Message {
  id: string;
  sender: string;
  text: string;
  isMe: boolean;
}

export default function ChatView() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'Elena Rivers', text: 'Hey Derrick! I just read your post in the "The Poetic Soul" track. The imagery of the rainy pine was simply stunning. It felt so honest.', isMe: false },
    { id: '2', sender: 'Me', text: 'Thank you so much Elena! That means a lot. I was a bit nervous about sharing it, but this community makes it feel safe.', isMe: true }
  ]);
  const [input, setInput] = useState('');
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Determine the WS URL (handling both http and https)
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    ws.current = new WebSocket(wsUrl);

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'chat') {
        setMessages((prev) => [...prev, {
          id: Date.now().toString(),
          sender: data.sender || 'Anonymous',
          text: data.text,
          isMe: false
        }]);
      }
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  const handleSend = () => {
    if (!input.trim() || !ws.current) return;

    const msgData = {
      type: 'chat',
      sender: 'Derrick',
      text: input
    };

    ws.current.send(JSON.stringify(msgData));
    
    setMessages((prev) => [...prev, {
      id: Date.now().toString(),
      sender: 'Me',
      text: input,
      isMe: true
    }]);
    
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
      <div className="w-72 bg-white rounded-xl border border-paper-100 overflow-hidden flex flex-col shadow-sm">
        <div className="p-4 border-b border-paper-50 bg-paper-50/30">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ink-700">Direct Messages</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {['Elena Rivers', 'Marcus Thorne', 'Chief AI Editor', 'Sarah Chen'].map((name, i) => (
            <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${i === 0 ? 'bg-ink-900 text-white shadow-md' : 'hover:bg-paper-50'}`}>
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} className="w-8 h-8 rounded-full border border-white/20" alt="avatar" />
              <div className="text-left flex-1 min-w-0">
                <p className="font-bold text-xs truncate">{name}</p>
                <p className={`text-[10px] truncate ${i === 0 ? 'text-white/60' : 'text-gray-400'}`}>Hey, I loved your latest poem!</p>
              </div>
              {i === 0 && <span className="ml-auto bg-red-500 w-1.5 h-1.5 rounded-full"></span>}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 bg-white rounded-xl border border-paper-100 flex flex-col shadow-sm">
        <div className="p-4 border-b border-paper-50 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3 text-left">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Elena Rivers" className="w-8 h-8 rounded-full border border-paper-100" alt="avatar" />
            <div>
              <h3 className="font-bold text-xs text-ink-900 leading-none mb-1">Elena Rivers</h3>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-6 space-y-4 overflow-y-auto custom-scrollbar bg-[#FDFBF7]">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-4 rounded-xl max-w-lg shadow-sm border ${
                msg.isMe 
                ? 'bg-ink-900 text-white border-ink-900' 
                : 'bg-white text-ink-800 border-paper-100'
              }`}>
                 <p className="text-sm leading-relaxed text-left">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-white border-t border-paper-50">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 bg-paper-50 border border-paper-100 rounded-lg py-2.5 px-4 text-xs focus:ring-1 focus:ring-ink-900 transition-all font-medium outline-none"
            />
            <button 
              type="submit"
              className="bg-ink-900 text-white p-2.5 rounded-lg shadow-md hover:bg-black transition-colors"
            >
              <MessageSquare size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
