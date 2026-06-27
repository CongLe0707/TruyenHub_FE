import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storyApi } from '../api/story';
import { Loader2, ArrowLeft, Play, Square } from 'lucide-react';

export const StoryReadPage = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const [chapter, setChapter] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isReading, setIsReading] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const audioQueueRef = React.useRef<string[]>([]);

  // Tải danh sách giọng đọc của máy tính
  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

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

  const playNextChunk = () => {
    if (audioQueueRef.current.length === 0) {
      setIsReading(false);
      return;
    }
    
    const textChunk = audioQueueRef.current.shift();
    if (!textChunk || !textChunk.trim()) {
      playNextChunk();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textChunk);
    utterance.lang = 'vi-VN';
    
    let availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
    const viVoice = availableVoices.find(v => 
      v.lang.toLowerCase().includes('vi') || 
      v.name.toLowerCase().includes('vietnam')
    );
    
    if (viVoice) {
      utterance.voice = viVoice;
    }

    utterance.onend = () => playNextChunk();
    utterance.onerror = (e) => {
      console.error("SpeechSynthesis error:", e);
      playNextChunk();
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleReading = () => {
    if (isReading) {
      window.speechSynthesis.cancel();
      audioQueueRef.current = [];
      setIsReading(false);
    } else {
      if (!chapter?.content) return;
      
      // Strip HTML tags
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = chapter.content;
      const textToRead = tempDiv.textContent || tempDiv.innerText || "";
      
      // Chia nhỏ thành các đoạn dưới 100 ký tự để không bao giờ bị Google chặn
      const sentences = textToRead.match(/[^.!?,\n]+[.!?,\n]+/g) || [textToRead];
      const chunks: string[] = [];
      let currentChunk = '';

      sentences.forEach(sentence => {
        if (currentChunk.length + sentence.length > 100) {
          if (currentChunk) chunks.push(currentChunk.trim());
          if (sentence.length > 100) {
              // Cắt theo từng chữ nếu câu quá dài
              const words = sentence.split(' ');
              let temp = '';
              words.forEach(w => {
                 if (temp.length + w.length > 100) {
                    chunks.push(temp.trim());
                    temp = w;
                 } else {
                    temp += (temp ? ' ' : '') + w;
                 }
              });
              currentChunk = temp;
          } else {
              currentChunk = sentence;
          }
        } else {
          currentChunk += (currentChunk ? ' ' : '') + sentence;
        }
      });
      if (currentChunk) chunks.push(currentChunk.trim());

      audioQueueRef.current = chunks;
      setIsReading(true);
      playNextChunk();
    }
  };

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

        {/* AI Voice Read Button */}
        <button 
          onClick={toggleReading}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold font-sans transition-all shadow-lg ${
            isReading 
              ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
              : 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]'
          }`}
        >
          {isReading ? (
            <>
              <Square className="w-4 h-4 fill-current" /> Dừng Đọc
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" /> AI Đọc Truyện
            </>
          )}
        </button>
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
