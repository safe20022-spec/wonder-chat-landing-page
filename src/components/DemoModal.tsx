import { useUIStore } from '../store/useUIStore';

const DemoModal = () => {
  const { isDemoModalOpen, demoVideoUrl, closeDemoModal } = useUIStore();

  if (!isDemoModalOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-10 animate-fade-in">
      
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        onClick={closeDemoModal}
      />

      <div className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10 z-10">
        
        <button 
          onClick={closeDemoModal}
          className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white w-8 h-8 rounded-full flex items-center justify-center transition z-20 text-sm cursor-pointer border border-white/10"
        >
          ✕
        </button>

        <div className="relative pt-[56.25%] bg-black">
          <iframe
            src={demoVideoUrl}
            title="WonderChat AI Demo Video"
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

      </div>
    </div>
  );
};

export default DemoModal;