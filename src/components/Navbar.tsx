import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Moon, Bell, BookOpen, LogOut } from 'lucide-react';

export const Navbar = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const storedName = localStorage.getItem('userName');
    if (token && storedName) {
      setUserName(storedName);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setUserName(null);
    window.location.href = '/';
  };

  return (
    <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-violet-500/20 rounded-xl group-hover:bg-violet-500/30 transition-colors">
                <BookOpen className="w-6 h-6 text-violet-400" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">TruyenHub</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Trang chủ</Link>
              <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Thể loại</Link>
              <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Xếp hạng</Link>
              <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Mới cập nhật</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3" />
              <input 
                type="text" 
                placeholder="Tìm kiếm truyện..." 
                className="bg-slate-900/50 border border-slate-800 rounded-full py-1.5 pl-9 pr-12 text-sm focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 w-64 transition-all placeholder:text-slate-500 text-slate-200"
              />
              <span className="absolute right-3 text-[10px] font-medium text-slate-500 border border-slate-700 rounded px-1.5 py-0.5">Ctrl K</span>
            </div>
            
            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors">
              <Moon className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full"></span>
            </button>
            
            {userName ? (
              <div className="hidden sm:flex items-center gap-3 ml-2">
                <span className="text-sm font-medium text-slate-200">
                  Hello, <span className="text-violet-400">{userName}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors"
                  title="Đăng xuất"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link 
                to="/login"
                className="hidden sm:flex bg-violet-600 hover:bg-violet-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
