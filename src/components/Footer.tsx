import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full py-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 border-t border-white/5 mt-auto">
      <div className="mb-4 md:mb-0">
        © 2025 TruyenHub. Tất cả quyền được bảo lưu.
      </div>
      <div className="flex items-center gap-6">
        <a href="#" className="hover:text-slate-300 transition-colors">Điều khoản sử dụng</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Chính sách bảo mật</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Liên hệ</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Giới thiệu</a>
      </div>
    </footer>
  );
};
