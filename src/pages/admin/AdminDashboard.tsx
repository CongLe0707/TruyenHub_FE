import React from 'react';
import { BookImage, BookText, Users, Tags } from 'lucide-react';

export const AdminDashboard = () => {
  const stats = [
    { title: 'Truyện Tranh', value: 'Quản lý', icon: BookImage, color: 'text-violet-400', bg: 'bg-violet-500/10' },
    { title: 'Truyện Chữ', value: 'Quản lý', icon: BookText, color: 'text-pink-400', bg: 'bg-pink-500/10' },
    { title: 'Tác Giả', value: 'Quản lý', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Thể Loại', value: 'Quản lý', icon: Tags, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Tổng quan hệ thống</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center mt-12">
        <h2 className="text-xl font-bold text-white mb-2">Chào mừng đến với khu vực Quản trị!</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Tại đây, bạn có thể thêm mới Thể loại, Tác giả, và trực tiếp đăng tải các bộ truyện tranh, truyện chữ lên hệ thống TruyenHub. Hãy sử dụng thanh điều hướng bên trái để bắt đầu.
        </p>
      </div>
    </div>
  );
};
