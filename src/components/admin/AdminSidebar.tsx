import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookImage, BookText, Tags, Users, ArrowLeft } from 'lucide-react';

export const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Tổng quan', path: '/admin', icon: LayoutDashboard },
    { name: 'Truyện Tranh', path: '/admin/comics', icon: BookImage },
    { name: 'Chương T.Tranh', path: '/admin/comic-chapters', icon: BookImage },
    { name: 'Truyện Chữ', path: '/admin/stories', icon: BookText },
    { name: 'Chương T.Chữ', path: '/admin/story-chapters', icon: BookText },
    { name: 'Thể Loại', path: '/admin/categories', icon: Tags },
    { name: 'Tác Giả', path: '/admin/authors', icon: Users },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 h-screen flex flex-col fixed left-0 top-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-tight">
          TruyenHub <span className="text-violet-500">Admin</span>
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
                  isActive 
                    ? 'bg-violet-500/20 text-violet-400' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <Link 
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-slate-400 hover:bg-slate-900 hover:text-white w-full"
        >
          <ArrowLeft className="w-5 h-5" />
          Về trang chủ
        </Link>
      </div>
    </aside>
  );
};
