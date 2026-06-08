import { useAuthStore } from '../store/useAuthStore';
import { useUIStore } from '../store/useUIStore';

const CTA = () => {
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const openDemoModal = useUIStore((state) => state.openDemoModal);

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 mt-20 select-none">
      <div className="relative rounded-3xl p-8 md:p-12 text-center overflow-hidden border border-indigo-500/30 bg-gradient-to-b from-indigo-950/40 to-[#070514] shadow-2xl shadow-indigo-500/10">
        
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-indigo-600/30 rounded-full blur-3xl pointer-events-none -z-10 will-change-transform" />
        
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Maximize your support capacity <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              without extra hiring
            </span>
          </h3>
          <p className="text-zinc-400 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
            Join hundreds of forward-thinking brands scaling their customer success operations effortlessly with WonderChat.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 max-w-sm sm:max-w-none mx-auto">
            <button 
              onClick={() => openAuthModal('signup')} 
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-xl text-xs md:text-sm transition shadow-lg shadow-indigo-600/25 cursor-pointer transform active:scale-[0.99]"
            >
              Get Started for Free
            </button>
            <button 
              onClick={() => openDemoModal()} 
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-medium px-6 py-3 rounded-xl text-xs md:text-sm transition flex items-center justify-center gap-2 cursor-pointer transform active:scale-[0.99]"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <span>Book a demo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;