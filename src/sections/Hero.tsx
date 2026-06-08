import { useAuthStore } from '../store/useAuthStore';
import { useUIStore } from '../store/useUIStore';

const Hero = () => {
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const openDemoModal = useUIStore((state) => state.openDemoModal);
  
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-12 text-center select-none">
      <div className="space-y-6 max-w-4xl mx-auto">
        
        <div className="inline-flex items-center gap-2 bg-indigo-950/50 border border-indigo-500/30 px-4 py-1.5 rounded-full text-xs text-indigo-300 animate-fade-in">
          ✨ AI Chatbot Builder for Team Efficiency
        </div>
        
        <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
          Instantly build an AI chatbot <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent will-change-transform">
            with your knowledge base
          </span>
        </h1>
        
        <p className="text-zinc-400 max-w-2xl mx-auto text-base text-md md:text-lg">
          Connect your data sources, customize your AI assistant, and embed it onto your website in less than 5 minutes. No coding required.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-4 pt-4">
          <button 
            onClick={() => openAuthModal('signup')} 
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3.5 rounded-xl transition shadow-lg shadow-indigo-600/25 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Start free trial
          </button>
          
          <button 
            onClick={() => openDemoModal()} 
            className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-medium px-8 py-3.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg 
              className="w-3 h-3 text-white fill-current" 
              viewBox="0 0 24 24" 
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch demo
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;