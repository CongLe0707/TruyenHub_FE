import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2 } from 'lucide-react';

export const ManageStoryChaptersPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const [stories, setStories] = useState<any[]>([]);

  // Chapter Form State
  const [chapStoryName, setChapStoryName] = useState('');
  const [chapNumber, setChapNumber] = useState('');
  const [chapTitle, setChapTitle] = useState('');
  const [chapContent, setChapContent] = useState('');

  const fetchData = async () => {
    try {
      const res = await adminApi.getStories();
      if (res.data && res.data.storyDtoLists) {
        setStories(res.data.storyDtoLists);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg('');
    try {
      const res = await adminApi.createStoryChapter(chapStoryName, chapNumber, chapTitle, chapContent);
      setMsg(res.resultMessage || 'Đã tạo chương mới!');
      if(res.resultStatus === '0000') {
        setChapNumber(''); setChapTitle(''); setChapContent('');
      }
    } catch (err) { setMsg('Lỗi kết nối.'); } 
    finally { setLoading(false); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Thêm Chương Truyện Chữ</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-pink-500/20 border border-pink-500/50 rounded-xl text-pink-300 font-medium">
          {msg}
        </div>
      )}

      <div className="max-w-3xl">
        <form onSubmit={handleCreateChapter} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Thêm Chương Mới</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Chọn truyện chữ</label>
              <select required value={chapStoryName} onChange={e=>setChapStoryName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500">
                <option value="">-- Chọn truyện cần thêm chương --</option>
                {stories.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-sm text-slate-400 mb-1">Số chương</label>
                <input required type="number" value={chapNumber} onChange={e=>setChapNumber(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500" />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-slate-400 mb-1">Tiêu đề chương</label>
                <input required value={chapTitle} onChange={e=>setChapTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Nội dung chương (Text/HTML)</label>
              <textarea required value={chapContent} onChange={e=>setChapContent(e.target.value)} className="w-full min-h-[300px] bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 rounded-lg flex justify-center">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Thêm Chương"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
