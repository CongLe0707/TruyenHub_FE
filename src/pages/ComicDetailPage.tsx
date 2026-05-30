import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StarRating } from '../components/StarRating';
import { CommentSection } from '../components/CommentSection';
import { comicApi } from '../api/comic';
import { Loader2, Clock, ListOrdered, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export const ComicDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [comic, setComic] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchDetail = async () => {
      try {
        const res = await comicApi.getDetail(id);
        if (res.resultStatus === '0000') {
          setComic(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch comic details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-violet-500" />
        </div>
      </div>
    );
  }

  if (!comic) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-slate-400">
          Không tìm thấy truyện tranh này.
        </div>
      </div>
    );
  }

  const coverImage = comic.coverImage ? (comic.coverImage.startsWith('http') ? comic.coverImage : `http://localhost:8080/${comic.coverImage}`) : "https://images.unsplash.com/photo-1613376023733-7740951528c1?q=80&w=1200&auto=format&fit=crop";

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col relative overflow-hidden">
      <Navbar />

      {/* Banner Background */}
      <div className="absolute top-0 left-0 w-full h-[50vh] z-0 overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center opacity-30 mix-blend-luminosity"
          style={{ backgroundImage: `url(${coverImage})`, filter: 'blur(8px)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950" />
      </div>

      <main className="flex-1 relative z-10 pt-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row gap-8 md:gap-12"
        >
          {/* Left Poster */}
          <div className="w-full md:w-1/3 lg:w-1/4 shrink-0 flex justify-center md:block">
            <div className="w-48 md:w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.3)] border-2 border-white/10 relative">
              <img 
                src={coverImage} 
                alt={comic.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-violet-600/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/10">
                <span className="text-xs font-semibold text-white">{comic.category}</span>
              </div>
            </div>
          </div>

          {/* Right Info */}
          <div className="flex-1 flex flex-col justify-end pt-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">{comic.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center gap-2 text-slate-300">
                <BookOpen className="w-5 h-5 text-violet-400" />
                <span>{comic.author}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-5 h-5 text-pink-400" />
                <span>{new Date(comic.createdAt).toLocaleDateString('vi-VN')}</span>
              </div>
            </div>

            {/* Star Rating */}
            <div className="mb-6">
              <StarRating
                initialRating={comic.avtRating || 0}
                onRate={async (score) => {
                  try {
                    const res = await comicApi.rateComic(comic.id, score);
                    return res.resultStatus === '0000';
                  } catch { return false; }
                }}
              />
            </div>

            <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-bold mb-3 text-slate-200">Tóm tắt nội dung</h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                {comic.description || "Chưa có mô tả cho truyện này."}
              </p>
            </div>

            <div className="flex gap-4">
              {comic.chapterComic && comic.chapterComic.length > 0 ? (
                <Link to={`/comic/chapter/${comic.chapterComic[0].id}`} className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded-full font-bold transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center gap-2">
                  <BookOpen className="w-5 h-5" /> Đọc ngay
                </Link>
              ) : (
                <button disabled className="bg-slate-800 text-slate-500 px-8 py-3 rounded-full font-bold flex items-center gap-2 cursor-not-allowed">
                  <BookOpen className="w-5 h-5" /> Chưa có chương
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Chapters Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16"
        >
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <ListOrdered className="w-6 h-6 text-violet-400" />
            <h2 className="text-2xl font-bold">Danh sách chương</h2>
            <span className="ml-2 bg-slate-800 text-violet-400 px-3 py-1 rounded-full text-sm font-semibold">
              {comic.chapterComic?.length || 0} chương
            </span>
          </div>

          {comic.chapterComic && comic.chapterComic.length > 0 ? (
            <div className="flex flex-col gap-3">
              {comic.chapterComic.map((chapter: any) => (
                <Link 
                  to={`/comic/chapter/${chapter.id}`}
                  key={chapter.id} 
                  className="bg-slate-900/30 hover:bg-slate-800/80 backdrop-blur-sm border border-white/5 hover:border-violet-500/30 rounded-xl p-4 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-violet-400 font-bold group-hover:bg-violet-500/20 transition-colors">
                      {chapter.numberChapter}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 group-hover:text-violet-400 transition-colors">
                        {chapter.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Cập nhật: {new Date(chapter.createdAt).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                    Đọc
                  </button>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-white/5">
              <p className="text-slate-400">Truyện này chưa có chương nào.</p>
            </div>
          )}
          
          <div className="mt-12">
            <CommentSection targetId={id!} type="comic" />
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};
