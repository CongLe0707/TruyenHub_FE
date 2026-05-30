import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2, Upload } from 'lucide-react';

export const ManageComicChaptersPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const [comics, setComics] = useState<any[]>([]);

  // Chapter Form State
  const [chapComicName, setChapComicName] = useState('');
  const [chapNumber, setChapNumber] = useState('');
  const [chapTitle, setChapTitle] = useState('');
  const [images, setImages] = useState<File[]>([]);

  const fetchData = async () => {
    try {
      const res = await adminApi.getComics();
      if (res.data && res.data.comicDtoList) {
        setComics(res.data.comicDtoList);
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
    if (!images || images.length === 0) return setMsg("Vui lòng chọn ít nhất 1 ảnh cho chương này!");
    setLoading(true); setMsg('');
    try {
      const res = await adminApi.createComicChapter(chapComicName, chapNumber, chapTitle, images);
      setMsg(res.resultMessage || 'Đã tạo chương mới!');
      if(res.resultStatus === '0000') {
        setChapNumber(''); setChapTitle(''); setImages([]);
      }
    } catch (err) { setMsg('Lỗi kết nối.'); } 
    finally { setLoading(false); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Thêm Chương Truyện Tranh</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-violet-500/20 border border-violet-500/50 rounded-xl text-violet-300 font-medium">
          {msg}
        </div>
      )}

      <div className="max-w-3xl">
        <form onSubmit={handleCreateChapter} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Thêm Chương (Chapter)</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Chọn truyện</label>
              <select required value={chapComicName} onChange={e=>setChapComicName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500">
                <option value="">-- Chọn truyện cần thêm chương --</option>
                {comics.map((c, i) => <option key={i} value={c.title}>{c.title}</option>)}
              </select>
            </div>
            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-sm text-slate-400 mb-1">Số chương</label>
                <input required type="number" value={chapNumber} onChange={e=>setChapNumber(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-slate-400 mb-1">Tiêu đề chương</label>
                <input required value={chapTitle} onChange={e=>setChapTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Danh sách Ảnh truyện (Nhiều File)</label>
              <label className="flex flex-col items-center justify-center w-full bg-slate-900 border border-dashed border-slate-600 rounded-lg p-10 cursor-pointer hover:bg-slate-800 transition-colors">
                <Upload className="w-10 h-10 text-violet-400 mb-4" />
                <span className="text-slate-300 font-medium mb-2">Click để tải lên các trang truyện</span>
                <span className="text-slate-500 text-sm text-center">
                  {images.length > 0 ? `Đã chọn ${images.length} file ảnh. Bấm để chọn thêm.` : "Chọn tất cả các trang ảnh của chương này. Có thể chọn nhiều lần."}
                </span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={e => {
                  if (e.target.files && e.target.files.length > 0) {
                    setImages(prev => [...prev, ...Array.from(e.target.files!)]);
                  }
                }} />
              </label>
              {images.length > 0 && (
                <div className="mt-2 flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
                  <span className="text-sm text-slate-300">Tổng cộng: <strong>{images.length}</strong> ảnh</span>
                  <button type="button" onClick={() => setImages([])} className="text-red-400 hover:text-red-300 text-sm font-semibold">
                    Xóa tất cả ảnh đã chọn
                  </button>
                </div>
              )}
            </div>
            <div className="pt-4">
              <button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg flex justify-center">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Tải lên & Tạo chương"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
