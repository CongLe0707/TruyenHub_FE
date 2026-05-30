import React from 'react';
import { Rocket, ShieldCheck, Smartphone, Star } from 'lucide-react';

export const Features = () => {
  return (
    <div className="w-full mt-24 mb-12 bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-fuchsia-500/10 rounded-2xl text-fuchsia-400">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Nhanh chóng</h4>
            <p className="text-slate-400 text-xs mt-1">Tốc độ tải trang siêu nhanh</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-violet-500/10 rounded-2xl text-violet-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Bảo mật</h4>
            <p className="text-slate-400 text-xs mt-1">Thông tin của bạn được bảo vệ</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Đa nền tảng</h4>
            <p className="text-slate-400 text-xs mt-1">Đọc mọi lúc, mọi nơi</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Cộng đồng</h4>
            <p className="text-slate-400 text-xs mt-1">Kết nối với độc giả khác</p>
          </div>
        </div>
      </div>
    </div>
  );
};
