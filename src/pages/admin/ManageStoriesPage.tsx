import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2 } from 'lucide-react';

export const ManageStoriesPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  
  // Data for comboboxes
  const [authors, setAuthors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // Story Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [authorName, setAuthorName] = useState('');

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

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg('');
    if (!coverImage) {
      setMsg('Vui lòng chọn ảnh bìa!');
      setLoading(false);
      return;
    }
    try {
      const res = await adminApi.createStory(title, description, coverImage, categoryName, authorName);
      setMsg(res.resultMessage || 'Đã tạo truyện chữ!');
      if(res.resultStatus === '0000') {
        setTitle(''); setDescription(''); setCoverImage(null); setCategoryName(''); setAuthorName('');
        fetchData(); // Refresh list of stories
      }
    } catch (err) { setMsg('Lỗi kết nối.'); } 
    finally { setLoading(false); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Quản lý Truyện Chữ</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-pink-500/20 border border-pink-500/50 rounded-xl text-pink-300 font-medium">
          {msg}
        </div>
      )}

      <div className="max-w-3xl">
          <form onSubmit={handleCreateStory} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Thêm Truyện Chữ Mới</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Tên truyện</label>
                <input required value={title} onChange={e=>setTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Tác giả</label>
                  <select required value={authorName} onChange={e=>setAuthorName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500">
                    <option value="">-- Chọn tác giả --</option>
                    {authors.map((a, i) => <option key={i} value={a.name}>{a.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Thể loại</label>
                  <select required value={categoryName} onChange={e=>setCategoryName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500">
                    <option value="">-- Chọn thể loại --</option>
                    {categories.map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Ảnh Bìa</label>
                <input type="file" accept="image/*" required onChange={e => setCoverImage(e.target.files ? e.target.files[0] : null)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Mô tả nội dung</label>
                <textarea rows={4} required value={description} onChange={e=>setDescription(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500" />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 rounded-lg flex justify-center">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Tạo Truyện Mới"}
              </button>
            </div>
          </form>
      </div>
    </div>
  );
};
