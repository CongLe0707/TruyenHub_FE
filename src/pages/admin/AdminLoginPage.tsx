import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../../components/AuthForm';
import { ShieldCheck } from 'lucide-react';

export const AdminLoginPage = () => {
  const navigate = useNavigate();

  // If already logged in as admin, redirect to admin dashboard
  useEffect(() => {
    const role = localStorage.getItem('role');
    if (localStorage.getItem('token') && (role === 'admin' || role === 'ADMIN')) {
      navigate('/admin');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/5 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Logo / Branding */}
      <div className="relative z-10 mb-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 shadow-[0_0_40px_rgba(239,68,68,0.3)] mb-6">
          <ShieldCheck className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          TruyenHub <span className="text-red-500">Admin</span>
        </h1>
        <p className="text-slate-500 text-sm mt-2">Hệ thống quản trị nội dung</p>
      </div>

      {/* Auth Form with isAdmin=true */}
      <div className="relative z-10 w-full max-w-md">
        <AuthForm isAdmin={true} />
      </div>

      {/* Footer */}
      <p className="relative z-10 mt-8 text-xs text-slate-600">
        © 2026 TruyenHub. Khu vực quản trị viên.
      </p>
    </div>
  );
};
