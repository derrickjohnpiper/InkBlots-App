import React from 'react';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

export default function CalendarView() {
  const events = [
    { title: "Ghost-Writing Workshop", date: "May 25", time: "2:00 PM", type: "Workshop", attendees: 45 },
    { title: "Monthly Coffee & Ink", date: "June 2", time: "10:00 AM", type: "Meetup", attendees: 12 },
    { title: "Live Feedback Session", date: "May 20", time: "5:00 PM", type: "Workshop", attendees: 89 },
    { title: "Voice & Tone Mastery", date: "June 15", time: "11:00 AM", type: "Workshop", attendees: 21 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between py-2 border-b border-paper-100">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Next Live Workshops</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event, i) => (
          <div key={i} className={`p-6 rounded-xl border flex flex-col gap-4 text-left shadow-sm group ${
            event.type === 'Workshop' ? 'bg-orange-50 border-orange-100' : 'bg-white border-paper-100'
          }`}>
            <div>
              <p className={`text-sm font-bold ${event.type === 'Workshop' ? 'text-orange-800' : 'text-ink-900'}`}>{event.title}</p>
              <p className={`text-[10px] mt-1 ${event.type === 'Workshop' ? 'text-orange-600' : 'text-gray-500'}`}>Led by Chief Editor Agent-7</p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5">
              <span className={`text-[10px] font-bold ${event.type === 'Workshop' ? 'text-orange-800' : 'text-ink-700'}`}>
                {event.date} @ {event.time}
              </span>
              <button className={`${
                event.type === 'Workshop' ? 'bg-orange-600' : 'bg-ink-900'
              } text-white px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest shadow-md hover:opacity-90 transition-opacity`}>
                RSVP
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
