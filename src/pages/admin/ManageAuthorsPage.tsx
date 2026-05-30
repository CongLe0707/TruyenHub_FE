import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin';
import { Loader2 } from 'lucide-react';

export const ManageAuthorsPage = () => {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  
  const [authors, setAuthors] = useState<any[]>([]);

  const [authName, setAuthName] = useState('');
  const [authBio, setAuthBio] = useState('');

  const fetchAuthors = async () => {
    try {
      const res = await adminApi.getAuthors();
      if (res.data) setAuthors(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleCreateAuthor = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await adminApi.createAuthor(authName, authBio);
      setMsg(res.resultMessage || 'Đã tạo tác giả!');
      if(res.resultStatus === '0000') { 
        setAuthName(''); setAuthBio(''); 
        fetchAuthors();
      }
    } catch (err) {
      setMsg('Lỗi kết nối.');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Quản lý Tác giả</h1>
      
      {msg && (
        <div className="mb-6 p-4 bg-blue-500/20 border border-blue-500/50 rounded-xl text-blue-300 font-medium">
          {msg}
        </div>
      )}

      <div className="mb-8 max-w-2xl">
        <form onSubmit={handleCreateAuthor} className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Thêm Tác giả mới</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Tên Tác giả</label>
              <input type="text" required value={authName} onChange={e => setAuthName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="VD: Oda Eiichiro" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Tiểu sử (Bio)</label>
              <textarea rows={3} required value={authBio} onChange={e => setAuthBio(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="Tiểu sử tác giả..." />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Tạo Tác Giả
            </button>
          </div>
        </form>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Danh sách Tác giả</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Tên Tác giả</th>
                <th className="px-4 py-3 rounded-tr-lg">Tiểu sử</th>
              </tr>
            </thead>
            <tbody>
              {authors.map((auth, idx) => (
                <tr key={idx} className="border-b border-slate-800 hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-medium text-white">{auth.name}</td>
                  <td className="px-4 py-3 text-sm">{auth.bio}</td>
                </tr>
              ))}
              {authors.length === 0 && (
                 <tr>
                    <td colSpan={2} className="px-4 py-8 text-center text-slate-500">Chưa có tác giả nào</td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
