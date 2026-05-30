import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { comicApi } from '../api/comic';
import { Loader2, ArrowLeft } from 'lucide-react';

export const ComicReadPage = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const [chapter, setChapter] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!chapterId) return;
    const fetchChapter = async () => {
      try {
        const res = await comicApi.getChapterDetail(chapterId);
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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-violet-500" />
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-slate-400 gap-4">
        <p>Không tìm thấy nội dung chương này.</p>
        <Link to="/" className="text-violet-400 hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-slate-300 font-sans flex flex-col relative">
      {/* Top Reading Navbar (Minimal) */}
      <div className="sticky top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/5 px-4 py-3 flex items-center justify-between transition-opacity hover:opacity-100 opacity-0 md:opacity-100">
        <div className="flex items-center gap-4">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-white font-bold truncate max-w-[200px] md:max-w-md">{chapter.title || `Chương ${chapter.chapterNumber}`}</h1>
            <p className="text-xs text-slate-500">Chương {chapter.chapterNumber}</p>
          </div>
        </div>
      </div>

      {/* Comic Images */}
      <main className="flex-1 w-full max-w-3xl mx-auto flex flex-col items-center bg-black">
        {chapter.images && chapter.images.length > 0 ? (
          chapter.images
            .sort((a: any, b: any) => a.pageNumber - b.pageNumber)
            .map((img: any) => (
              <img 
                key={img.id}
                src={img.imageUrl.startsWith('http') ? img.imageUrl : `http://localhost:8080/${img.imageUrl}`} 
                alt={`Page ${img.pageNumber}`}
                className="w-full h-auto block select-none"
                loading="lazy"
              />
            ))
        ) : (
          <div className="py-20 text-center text-slate-500">
            Chương này chưa có hình ảnh nào.
          </div>
        )}
      </main>

      {/* Bottom Navigation (Optional) */}
      <div className="w-full bg-black/90 border-t border-white/5 py-4 px-4 flex justify-center mt-auto">
        <span className="text-xs text-slate-600">Hết chương {chapter.chapterNumber}</span>
      </div>
    </div>
  );
};
