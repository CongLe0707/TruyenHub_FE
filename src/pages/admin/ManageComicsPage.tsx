import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2, Upload } from 'lucide-react';

export const ManageComicsPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  // Data for comboboxes
  // Data for comboboxes
  const [authors, setAuthors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // Comic Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const fetchData = async () => {
    try {
      const [authRes, catRes] = await Promise.all([
        adminApi.getAuthors(),
        adminApi.getCategories()
      ]);
      if (authRes.data) setAuthors(authRes.data);
      if (catRes.data) setCategories(catRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateComic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coverFile) return setMsg("Vui lòng chọn ảnh bìa!");
    setLoading(true); setMsg('');
    try {
      const res = await adminApi.createComic(title, description, categoryName, authorName, coverFile);
      setMsg(res.resultMessage || 'Đã tạo truyện tranh!');
      if(res.resultStatus === '0000') {
        setTitle(''); setDescription(''); setCategoryName(''); setAuthorName(''); setCoverFile(null);
        fetchData(); // Refresh list of comics
      }
    } catch (err) { setMsg('Lỗi kết nối.'); } 
    finally { setLoading(false); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Quản lý Truyện Tranh</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-violet-500/20 border border-violet-500/50 rounded-xl text-violet-300 font-medium">
          {msg}
        </div>
      )}

      <div className="max-w-3xl">
          <form onSubmit={handleCreateComic} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Thêm Truyện Tranh Mới</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Tên truyện</label>
                <input required value={title} onChange={e=>setTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Tác giả</label>
                  <select required value={authorName} onChange={e=>setAuthorName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500">
                    <option value="">-- Chọn tác giả --</option>
                    {authors.map((a, i) => <option key={i} value={a.name}>{a.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Thể loại</label>
                  <select required value={categoryName} onChange={e=>setCategoryName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500">
                    <option value="">-- Chọn thể loại --</option>
                    {categories.map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Ảnh Bìa (File upload)</label>
                <label className="flex items-center justify-center w-full bg-slate-900 border border-dashed border-slate-600 rounded-lg p-4 cursor-pointer hover:bg-slate-800 transition-colors">
                  <Upload className="w-5 h-5 text-slate-400 mr-2" />
                  <span className="text-slate-300 text-sm">{coverFile ? coverFile.name : "Chọn file ảnh"}</span>
                  <input type="file" required accept="image/*" className="hidden" onChange={e => setCoverFile(e.target.files?.[0] || null)} />
                </label>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Mô tả nội dung</label>
                <textarea rows={4} required value={description} onChange={e=>setDescription(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg flex justify-center">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Tạo Truyện Mới"}
              </button>
            </div>
          </form>
      </div>
    </div>
  );
};
