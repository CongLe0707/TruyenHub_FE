import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ComicCard } from '../components/ComicCard';
import { StoryCard } from '../components/StoryCard';
import { comicApi } from '../api/comic';
import { storyApi } from '../api/story';
import { Loader2, Flame, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

import bgImage from '../assets/hinh-nen-thanh-guom-diet-quy-5.jpg';

export const HomePage = () => {
  const navigate = useNavigate();
  const [comics, setComics] = useState<any[]>([]);
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Optional: require login to view home page
    // if (!localStorage.getItem('token')) {
    //   navigate('/login');
    // }

    const fetchData = async () => {
      try {
        const [comicRes, storyRes] = await Promise.all([
          comicApi.getList(),
          storyApi.getList()
        ]);
        
        if (comicRes.resultStatus === '0000') {
          setComics(comicRes.data.comicDtoList || []);
        }
        if (storyRes.resultStatus === '0000') {
          setStories(storyRes.data.storyDtoLists || []);
        }
      } catch (error) {
        console.error("Failed to fetch home page data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col relative overflow-hidden">
      {/* Anime Background */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: `url(${bgImage})`
        }}
      />

      <Navbar />

      <main className="flex-1 relative z-10 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col pb-12">
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin text-violet-500" />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-16"
          >
            {/* Comics Section */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-pink-500/10 rounded-xl text-pink-400">
                    <Flame className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold">Truyện Tranh Nổi Bật</h2>
                </div>
                <a href="#" className="text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors">Xem tất cả →</a>
              </div>
              
              {comics.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                  {comics.slice(0, 8).map(comic => (
                    <ComicCard key={comic.id} comic={comic} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-white/5">
                  <p className="text-slate-400">Chưa có dữ liệu truyện tranh.</p>
                </div>
              )}
            </section>

            {/* Stories Section */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-violet-500/10 rounded-xl text-violet-400">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold">Truyện Chữ Mới Cập Nhật</h2>
                </div>
                <a href="#" className="text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors">Xem tất cả →</a>
              </div>
              
              {stories.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stories.slice(0, 9).map(story => (
                    <StoryCard key={story.id} story={story} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-white/5">
                  <p className="text-slate-400">Chưa có dữ liệu truyện chữ.</p>
                </div>
              )}
            </section>

          </motion.div>
        )}
      </main>

      <div className="mt-auto relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Footer />
      </div>
    </div>
  );
};
