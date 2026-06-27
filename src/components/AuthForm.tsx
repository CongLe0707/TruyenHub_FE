import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { authApi } from '../api/auth';

interface AuthFormProps {
  isAdmin?: boolean;
}

export const AuthForm: React.FC<AuthFormProps> = ({ isAdmin = false }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form states
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [numberPhone, setNumberPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    if (userName.length < 3 || userName.length > 30) {
      setErrorMsg('Tên đăng nhập phải từ 3 đến 30 ký tự.');
      return;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(userName)) {
      setErrorMsg('Tên đăng nhập không được chứa ký tự đặc biệt hoặc khoảng trắng.');
      return;
    }

    if (password.length < 6 || password.length > 50) {
      setErrorMsg('Mật khẩu phải từ 6 đến 50 ký tự.');
      return;
    }

    if (!isLogin) {
      if (email.length > 50) {
        setErrorMsg('Email không được quá dài (tối đa 50 ký tự).');
        return;
      }
      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
        setErrorMsg('Email không hợp lệ. Vui lòng sử dụng đuôi @gmail.com');
        return;
      }

      if (!/^\d{10}$/.test(numberPhone)) {
        setErrorMsg('Số điện thoại phải bao gồm đúng 10 chữ số.');
        return;
      }

      if (password !== confirmPassword) {
        setErrorMsg('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    setLoading(true);

    try {
      let data;
      if (isLogin) {
        data = await authApi.login(userName, password);
      } else {
        data = await authApi.register(userName, email, numberPhone, password);
      }

      if (data.resultStatus === '0000') {
        const role = data.data?.role || 'user';
        
        // Admin login page: block non-admin users
        if (isAdmin && isLogin && role !== 'admin' && role !== 'ADMIN') {
          setErrorMsg('Bạn không có quyền truy cập hệ thống Quản trị viên!');
          setLoading(false);
          return;
        }

        setSuccessMsg(isLogin ? 'Đăng nhập thành công!' : 'Đăng ký thành công!');
        if (data.data?.accessToken) {
          localStorage.setItem('token', data.data.accessToken);
          localStorage.setItem('userName', userName);
          localStorage.setItem('role', role);
          
          if (isAdmin || role === 'admin' || role === 'ADMIN') {
            setTimeout(() => { window.location.href = '/admin'; }, 1000);
          } else {
            setTimeout(() => { window.location.href = '/'; }, 1000);
          }
        }
      } else {
        setErrorMsg(data.resultMessage || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Lỗi kết nối đến máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8 relative overflow-hidden">
        {/* Glow effects */}
        {isAdmin ? (
          <>
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </>
        ) : (
          <>
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </>
        )}
        
        <div className="relative z-10">
          {/* Tabs - only show for user login */}
          {!isAdmin ? (
            <div className="flex border-b border-white/10 mb-8 relative">
              <button 
                onClick={() => { setIsLogin(true); setErrorMsg(''); setSuccessMsg(''); }}
                className={`flex-1 pb-4 text-sm font-semibold transition-colors ${isLogin ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Đăng nhập
              </button>
              <button 
                onClick={() => { setIsLogin(false); setErrorMsg(''); setSuccessMsg(''); }}
                className={`flex-1 pb-4 text-sm font-semibold transition-colors ${!isLogin ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Đăng ký
              </button>
              
              <motion.div 
                className="absolute bottom-0 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 w-1/2"
                animate={{ left: isLogin ? '0%' : '50%' }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          ) : (
            <div className="mb-8 border-b border-white/10 pb-4 text-center">
              <h2 className="text-xl font-bold text-white mb-2">HỆ THỐNG QUẢN TRỊ</h2>
            </div>
          )}

          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-white mb-2">
              {isAdmin ? 'Đăng nhập Admin 🛡️' : (isLogin ? 'Chào mừng trở lại! 👋' : 'Tạo tài khoản mới ✨')}
            </h2>
            <p className="text-sm text-slate-400">
              {isAdmin ? 'Khu vực dành riêng cho quản trị viên' : (isLogin ? 'Đăng nhập để tiếp tục hành trình đọc truyện' : 'Tham gia cộng đồng để nhận nhiều ưu đãi')}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-green-500/10 border border-green-500/50 rounded-xl text-green-400 text-sm text-center">
              {successMsg}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.form 
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300 block">Tên đăng nhập</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    placeholder="Nhập tên đăng nhập" 
                    className={`w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 transition-all ${isAdmin ? 'focus:border-red-500/50 focus:ring-red-500/50' : 'focus:border-violet-500/50 focus:ring-violet-500/50'}`}
                  />
                </div>
              </div>

              {!isLogin && !isAdmin && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 block">Email</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Nhập email" 
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 block">Số điện thoại</label>
                    <div className="relative">
                      <input 
                        type="tel" 
                        value={numberPhone}
                        onChange={(e) => setNumberPhone(e.target.value)}
                        required
                        placeholder="Nhập số điện thoại" 
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-300 block">Mật khẩu</label>
                  {isLogin && !isAdmin && <a href="#" className="text-xs text-violet-400 hover:text-violet-300">Quên mật khẩu?</a>}
                </div>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Nhập mật khẩu" 
                    className={`w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 transition-all ${isAdmin ? 'focus:border-red-500/50 focus:ring-red-500/50' : 'focus:border-violet-500/50 focus:ring-violet-500/50'}`}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && !isAdmin && (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 block">Xác nhận mật khẩu</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      placeholder="Nhập lại mật khẩu" 
                      className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
                    />
                  </div>
                </div>
              )}

              {isLogin && !isAdmin && (
                <div className="flex items-center">
                  <input type="checkbox" id="remember" className="w-4 h-4 rounded bg-slate-900/50 border-slate-700/50 text-violet-500 focus:ring-violet-500/50 focus:ring-offset-slate-950" />
                  <label htmlFor="remember" className="ml-2 text-sm text-slate-300">Ghi nhớ đăng nhập</label>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className={`w-full py-3 px-4 mt-2 flex justify-center items-center gap-2 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 ${isAdmin ? 'bg-gradient-to-r from-red-600 to-orange-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]'}`}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isLogin ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            </motion.form>
          </AnimatePresence>

          {!isAdmin && (
            <>
              <div className="mt-8">
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-700/50"></div>
                  </div>
                  <span className="relative bg-[#0B1020] px-4 text-xs text-slate-400">
                    Hoặc {isLogin ? 'đăng nhập' : 'đăng ký'} với
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <button className="flex items-center justify-center py-2.5 px-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/50 transition-colors group">
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </button>
                  <button className="flex items-center justify-center py-2.5 px-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/50 transition-colors group">
                    <svg className="w-5 h-5 text-[#1877F2] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button className="flex items-center justify-center py-2.5 px-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/50 transition-colors group">
                    <svg className="w-5 h-5 text-[#5865F2] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
                    </svg>
                  </button>
                </div>
                
                <p className="text-center mt-6 text-sm text-slate-400">
                  Chưa có tài khoản?{' '}
                  <button type="button" onClick={() => setIsLogin(false)} className="text-violet-400 font-medium hover:text-violet-300">
                    Đăng ký ngay
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};
