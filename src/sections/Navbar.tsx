import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useUIStore } from '../store/useUIStore';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const { isLoggedIn, user, openAuthModal, logout } = useAuthStore();
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();

  useEffect(() => {
    let lastScrollState = false;

    const handleScroll = () => {
      const shouldScroll = window.scrollY > 10;
      
      if (shouldScroll !== lastScrollState) {
        lastScrollState = shouldScroll;
        setIsScrolled(shouldScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthAction = (type: 'login' | 'signup') => {
    closeMobileMenu();
    openAuthModal(type);
  };

  return (
    <nav
      className={`sticky top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030014]/80 backdrop-blur-md border-b border-purple-500/30 shadow-[0_4px_30px_rgba(147,51,234,0.15)]'
          : 'bg-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <div className="flex items-center gap-2 font-bold text-lg tracking-wider z-50">
          <span className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-xs text-white">W</span>
          <span className="text-white">WonderChat</span><span className="text-indigo-500">.ai</span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm text-zinc-400">
          <a href="#services" className="hover:text-white transition">Services</a>
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4 animate-fade-in">
              <button onClick={logout} className="text-xs text-zinc-500 hover:text-red-400 transition cursor-pointer">
                Logout
              </button>
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-indigo-600/20 cursor-pointer">
                Dashboard 🚀
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border border-white/20 flex items-center justify-center font-bold text-sm text-white shadow-inner" title={user?.email}>
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
          ) : (
            <>
              <button onClick={() => openAuthModal('login')} className="text-sm border border-white/10 px-3 py-1.5 rounded-lg font-medium text-zinc-400 hover:text-white transition cursor-pointer bg-white/5">
                Login
              </button>
              <button onClick={() => openAuthModal('signup')} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-indigo-600/20 cursor-pointer">
                Sign Up
              </button>
            </>
          )}
        </div>

        <button 
          onClick={toggleMobileMenu}
          className="block md:hidden text-zinc-400 hover:text-white text-xl transition focus:outline-none z-50 cursor-pointer"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

      </div>

      <div 
        className={`fixed inset-x-0 top-0 pt-24 pb-8 px-6 bg-[#030014]/95 backdrop-blur-lg border-b border-white/10 transition-all duration-300 md:hidden flex flex-col space-y-6 z-40 shadow-2xl ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-10 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-4 text-center text-base font-medium text-zinc-300">
          <a href="#services" onClick={closeMobileMenu} className="hover:text-white transition py-1">Services</a>
          <a href="#features" onClick={closeMobileMenu} className="hover:text-white transition py-1">Features</a>
          <a href="#pricing" onClick={closeMobileMenu} className="hover:text-white transition py-1">Pricing</a>
          <a href="#contact" onClick={closeMobileMenu} className="hover:text-white transition py-1">Contact</a>
        </div>

        <hr className="border-white/5" />
        <div className="flex flex-col items-center gap-4">
          {isLoggedIn ? (
            <div className="w-full flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 py-2 px-4 rounded-xl w-full justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs text-white">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="text-sm font-medium text-white max-w-[150px] truncate">{user?.name || 'User'}</span>
              </div>
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-3 rounded-xl text-sm font-medium text-white shadow-lg shadow-indigo-600/20">
                Dashboard 🚀
              </button>
              <button onClick={() => { closeMobileMenu(); logout(); }} className="text-sm text-zinc-500 hover:text-red-400 transition">
                Logout Account
              </button>
            </div>
          ) : (
            <div className="w-full flex flex-col gap-3">
              <button 
                onClick={() => handleAuthAction('login')}
                className="w-full py-3 border border-white/10 rounded-xl text-sm font-medium text-zinc-300 bg-white/5"
              >
                Login
              </button>
              <button 
                onClick={() => handleAuthAction('signup')}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium text-white shadow-lg"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;