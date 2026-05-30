import React from 'react';
import { motion } from 'framer-motion';
import { BookText, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface StoryProps {
  id: string;
  title: string;
  categoryName: string;
  authorName: string;
  createdAt: string;
  coverImage?: string;
  avrRating?: number;
}

export const StoryCard: React.FC<{ story: StoryProps }> = ({ story }) => {
  return (
    <Link to={`/story/${story.id}`} className="block">
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex gap-4 cursor-pointer hover:bg-slate-800/50 transition-colors shadow-lg"
      >
      <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-800 relative">
        <img 
          src={story.coverImage ? (story.coverImage.startsWith('http') ? story.coverImage : `http://localhost:8080/${story.coverImage}`) : "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=400&auto=format&fit=crop"} 
          alt={story.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end justify-center pb-2">
           <BookText className="w-5 h-5 text-violet-400" />
        </div>
      </div>
      <div className="flex flex-col flex-1">
        <h3 className="text-white font-bold text-base line-clamp-2 hover:text-violet-400 transition-colors">
          {story.title}
        </h3>
        <span className="text-violet-400 text-xs font-medium mt-1 bg-violet-500/10 self-start px-2 py-0.5 rounded-full border border-violet-500/20">
          {story.categoryName}
        </span>
        <p className="text-slate-400 text-sm mt-2">{story.authorName}</p>
        <div className="flex items-center gap-2 mt-auto text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          <span>{new Date(story.createdAt).toLocaleDateString('vi-VN')}</span>
          {story.avrRating != null && story.avrRating > 0 && (
            <div className="flex items-center gap-1 ml-auto text-yellow-500 font-bold bg-yellow-500/10 px-2 py-0.5 rounded-full">
              ★ {Number(story.avrRating).toFixed(1)}
            </div>
          )}
        </div>
        </div>
      </motion.div>
    </Link>
  );
};
