import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Bookmark, Heart, Shield } from 'lucide-react';

export const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      className="w-full h-full flex flex-col justify-center pr-8 lg:pr-16"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item} className="mb-6">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-wide uppercase">
          Thế Giới Truyện Tranh
        </span>
      </motion.div>

      <motion.h1 variants={item} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
        Khám phá <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">thế giới truyện</span> <br />
        không giới hạn
      </motion.h1>

      <motion.p variants={item} className="text-slate-400 text-lg max-w-lg mb-10 leading-relaxed">
        Đọc truyện miễn phí, cập nhật nhanh nhất, <br />
        trải nghiệm mượt mà trên mọi thiết bị.
      </motion.p>

      <motion.div variants={item} className="space-y-6 mb-12">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-slate-900/50 rounded-xl text-violet-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Cập nhật nhanh nhất</h3>
            <p className="text-sm text-slate-400">Truyện mới cập nhật mỗi ngày</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-slate-900/50 rounded-xl text-pink-400">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Thư viện đa dạng</h3>
            <p className="text-sm text-slate-400">Hàng ngàn bộ truyện hấp dẫn</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-slate-900/50 rounded-xl text-red-400">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Trải nghiệm tuyệt vời</h3>
            <p className="text-sm text-slate-400">Giao diện tối ưu cho người đọc</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-slate-900/50 rounded-xl text-emerald-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-semibold mb-1">Hoàn toàn miễn phí</h3>
            <p className="text-sm text-slate-400">Đọc mọi lúc, mọi nơi</p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={item} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm max-w-sm">
        <div className="flex -space-x-3">
          <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900" />
          <img src="https://i.pravatar.cc/100?img=2" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900" />
          <img src="https://i.pravatar.cc/100?img=3" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900" />
          <img src="https://i.pravatar.cc/100?img=4" alt="User" className="w-10 h-10 rounded-full border-2 border-slate-900" />
        </div>
        <div>
          <p className="text-sm text-slate-300">Tham gia cùng</p>
          <p className="text-white font-bold">100.000+ <span className="text-sm font-normal text-slate-400">độc giả khác</span></p>
        </div>
      </motion.div>
    </motion.div>
  );
};
