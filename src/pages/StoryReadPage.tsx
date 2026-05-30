import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storyApi } from '../api/story';
import { Loader2, ArrowLeft } from 'lucide-react';

export const StoryReadPage = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const [chapter, setChapter] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!chapterId) return;
    const fetchChapter = async () => {
      try {
        const res = await storyApi.getChapterDetail(chapterId);
        if (res.resultStatus === '0000') {
          setChapter(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch chapter details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchChapter();
  }, [chapterId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111113] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-pink-500" />
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="min-h-screen bg-[#111113] flex flex-col items-center justify-center text-slate-400 gap-4">
        <p>Không tìm thấy nội dung chương này.</p>
        <Link to="/" className="text-pink-400 hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111113] text-[#cfd2d6] flex flex-col relative selection:bg-pink-500/30" style={{ fontFamily: "'Lora', serif" }}>
      {/* Top Reading Navbar (Minimal) */}
      <div className="sticky top-0 w-full z-50 bg-[#111113]/90 backdrop-blur-md border-b border-white/5 px-4 py-3 flex items-center justify-between transition-opacity hover:opacity-100 opacity-0 md:opacity-100">
        <div className="flex items-center gap-4">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-slate-200 font-bold truncate max-w-[200px] md:max-w-md font-sans">
              {chapter.storyName}
            </h1>
            <p className="text-xs text-slate-500 font-sans">
              Chương {chapter.chapterNumber}: {chapter.title}
            </p>
          </div>
        </div>
      </div>

      {/* Story Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto flex flex-col py-8 px-4 sm:px-6 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-200 mb-8 text-center leading-relaxed">
          Chương {chapter.chapterNumber}: {chapter.title}
        </h2>
        
        <div 
          className="text-lg md:text-xl leading-[2.2] md:leading-[2.4] text-justify whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: chapter.content || "Chưa có nội dung." }}
        />
      </main>

      {/* Bottom Navigation (Optional) */}
      <div className="w-full border-t border-white/5 py-8 mt-12 flex justify-center">
        <span className="text-sm text-slate-600 font-sans">Hết chương {chapter.chapterNumber}</span>
      </div>
    </div>
  );
};
