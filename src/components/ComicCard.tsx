import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComicProps {
  id: string;
  title: string;
  categoryName: string;
  authorName: string;
  avtRating: number;
  createdAt: string;
  coverImage?: string; // We can use a placeholder if not provided
}

export const ComicCard: React.FC<{ comic: ComicProps }> = ({ comic }) => {
  return (
    <Link to={`/comic/${comic.id}`} className="block">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden cursor-pointer group shadow-xl hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all"
      >
      <div className="relative h-64 w-full bg-slate-800">
        {/* Placeholder image since backend doesn't seem to return a URL immediately in list, or we use a fallback */}
        <img 
          src={comic.coverImage ? (comic.coverImage.startsWith('http') ? comic.coverImage : `http://localhost:8080/${comic.coverImage}`) : "https://images.unsplash.com/photo-1613376023733-7740951528c1?q=80&w=600&auto=format&fit=crop"} 
          alt={comic.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />
        <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold text-white">{comic.avtRating || 'N/A'}</span>
        </div>
        <div className="absolute top-2 left-2 bg-violet-600/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/10">
          <span className="text-xs font-semibold text-white">{comic.categoryName}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-bold text-lg line-clamp-1 group-hover:text-violet-400 transition-colors">
          {comic.title}
        </h3>
        <p className="text-slate-400 text-sm mt-1">{comic.authorName}</p>
        <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          <span>{new Date(comic.createdAt).toLocaleDateString('vi-VN')}</span>
        </div>
        </div>
      </motion.div>
    </Link>
  );
};
