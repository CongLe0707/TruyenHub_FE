import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AuthForm } from '../components/AuthForm';
import { Features } from '../components/Features';
import { Navbar } from '../components/Navbar';
import bgImage from '../assets/hinh-nen-thanh-guom-diet-quy-1.jpg';

export const AuthPage = () => {
  const navigate = useNavigate();

  // If already logged in, redirect to home
  useEffect(() => {
    if (localStorage.getItem('token')) {
      navigate('/');
    }
  }, [navigate]);

  return (
    <div className="relative font-sans flex flex-col flex-1 w-full min-h-screen">
      <Navbar />
      {/* Anime Background */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: `url(${bgImage})`
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />

      {/* Mascot Support Bubble */}
      <div className="fixed bottom-6 right-6 z-50 animate-bounce cursor-pointer group hidden sm:block">
        <div className="absolute bottom-full right-full mb-2 mr-2 bg-slate-800 text-white text-xs px-3 py-2 rounded-2xl rounded-br-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Cần hỗ trợ?<br/>Nhấn vào mình nhé!
        </div>
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" 
          alt="Support Mascot" 
          className="w-16 h-16 rounded-full border-2 border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.5)] bg-slate-900 object-cover"
        />
      </div>

      <main className="flex-1 relative z-10 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col">
        <div className="flex-1 flex flex-col lg:flex-row items-center mt-8 lg:mt-12 gap-12 lg:gap-8">
          
          {/* Left: Hero Section (60% Desktop, hidden on Mobile) */}
          <div className="hidden md:block md:w-1/2 lg:w-[60%]">
            <Hero />
          </div>

          {/* Right: Auth Form (40% Desktop, 100% Mobile) */}
          <div className="w-full md:w-1/2 lg:w-[40%] flex justify-center lg:justify-end">
            <AuthForm />
          </div>
        </div>

        <Features />
      </main>
    </div>
  );
};
