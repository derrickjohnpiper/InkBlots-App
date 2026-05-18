import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Heart, Share2, MoreHorizontal, Eye, EyeOff } from 'lucide-react';

interface PostProps {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  challenge: string;
  prompt: string;
  content: string;
  isVisible: boolean;
  likes: number;
  comments: number;
  createdAt: string;
}

const Post = ({ author, challenge, prompt, content, isVisible, likes, comments, createdAt }: PostProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 shadow-sm hover:shadow-md transition-shadow mb-4 overflow-hidden text-left"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-paper-50 overflow-hidden border border-paper-100 shadow-sm">
          <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-bold text-ink-900 leading-none">{author.name}</p>
          <p className="text-[10px] text-gray-400 font-medium mt-0.5">{createdAt}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
            {isVisible ? 'Visible to Challenge' : 'Private Draft'}
          </span>
          <div className={`h-4 w-8 rounded-full relative cursor-pointer transition-colors ${isVisible ? 'bg-green-500' : 'bg-gray-200'}`}>
            <div className={`h-3 w-3 bg-white rounded-full absolute top-0.5 transition-all ${isVisible ? 'right-0.5 shadow-sm' : 'left-0.5'}`}></div>
          </div>
        </div>
      </div>

      <p className="font-serif text-lg italic leading-relaxed text-ink-800 mb-6 px-2">
        "{content}"
      </p>

      <div className="flex items-center gap-4 pt-4 border-t border-paper-50">
        <button className="px-4 py-1 bg-paper-50 border border-paper-100 rounded-full text-[10px] font-bold text-ink-700 hover:bg-white hover:border-echo-copper transition-all">
          ✨ Praise ({likes})
        </button>
        <button className="px-4 py-1 bg-paper-50 border border-paper-100 rounded-full text-[10px] font-bold text-ink-700 hover:bg-white hover:border-ink-900 transition-all">
          💬 Reply ({comments})
        </button>
      </div>
    </motion.div>
  );
};

export default function Feed() {
  const mockPosts = [
    {
      id: '1',
      author: { name: 'Elena Rivers', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena', role: 'Poetry Enthusiast' },
      challenge: 'The First Love Poetry',
      prompt: 'Let\'s write a poem about our very first true love.',
      content: 'I remember the scent of rainy pine, \nAnd how your hands felt just like mine. \nA nervous skip, a sudden start, \nThe very first echo of a beating heart. \n\nNo words were needed, only the air, \nAnd the unspoken truth that we were both there.',
      isVisible: true,
      likes: 24,
      comments: 5,
      createdAt: '2 hours ago'
    },
    {
      id: '2',
      author: { name: 'Marcus Thorne', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus', role: 'Ghost Writer' },
      challenge: 'Fiction Foundations',
      prompt: 'Describe a room that has been empty for fifty years.',
      content: 'The dust was a thick velvet blanket over the grand piano. Once, it played songs of laughter and champagne, now it only held the weight of silence. Moth-eaten curtains hung like tired soldiers, guarding windows that had forgotten the sun. In the center of the room, a single teacup sat on a lace doily, bone-white against the decay, waiting for a guest who would never arrive.',
      isVisible: true,
      likes: 42,
      comments: 12,
      createdAt: '5 hours ago'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between py-2 border-b border-paper-100 mb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Community Submissions</h2>
        <div className="flex gap-2">
          <span className="text-[10px] font-bold bg-white px-3 py-1 rounded-full border border-paper-100 shadow-sm cursor-pointer hover:bg-paper-50 transition-colors uppercase">Newest</span>
          <span className="text-[10px] font-bold bg-white px-3 py-1 rounded-full border border-paper-100 shadow-sm cursor-pointer opacity-50 hover:opacity-100 transition-opacity uppercase">Most Praised</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {mockPosts.map((post) => (
          <Post key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}
