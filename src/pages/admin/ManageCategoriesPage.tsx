import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2, Trash2 } from 'lucide-react';

export const ManageCategoriesPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  
  const [categories, setCategories] = useState<any[]>([]);

  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const fetchCategories = async () => {
    try {
      const res = await adminApi.getCategories();
      if (res.data) setCategories(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await adminApi.createCategory(catName, catDesc);
      setMsg(res.resultMessage || 'Đã tạo thể loại!');
      if(res.resultStatus === '0000') { 
        setCatName(''); setCatDesc(''); 
        fetchCategories();
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Lỗi kết nối.');
    } finally { setLoading(false); }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Bạn có chắc muốn xóa thể loại này?")) return;
    try {
      await adminApi.deleteCategory(id);
      fetchCategories();
    } catch (err) {
      alert("Lỗi khi xóa thể loại");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Quản lý Thể loại</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-violet-500/20 border border-violet-500/50 rounded-xl text-violet-300 font-medium">
          {msg}
        </div>
      )}

      <div className="mb-8 max-w-2xl">
        <form onSubmit={handleCreateCategory} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Thêm Thể loại mới</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Tên thể loại</label>
              <input type="text" required value={catName} onChange={e => setCatName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" placeholder="VD: Hành Động" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Mô tả</label>
              <textarea rows={3} required value={catDesc} onChange={e => setCatDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500" placeholder="Mô tả thể loại..." />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Tạo Thể Loại
            </button>
          </div>
        </form>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Danh sách Thể loại</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Tên Thể Loại</th>
                <th className="px-4 py-3">Mô tả</th>
                <th className="px-4 py-3 rounded-tr-lg w-32 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, idx) => (
                <tr key={idx} className="border-b border-slate-800 hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-medium text-white">{cat.name}</td>
                  <td className="px-4 py-3 text-sm">{cat.description}</td>
                  <td className="px-4 py-3 text-center">
                    <button 
                      onClick={() => handleDeleteCategory(cat.id || cat.name)}
                      className="p-2 text-red-400 hover:bg-red-400/20 rounded-lg transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                 <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-slate-500">Chưa có thể loại nào</td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
