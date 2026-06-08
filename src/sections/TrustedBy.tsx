import { 
  SiGitlab, 
  SiSquare, 
  SiWebflow, 
  SiLinear, 
  SiFramer, 
  SiSupabase, 
  SiStripe, 
  SiVercel, 
  SiSlack 
} from 'react-icons/si';

const TrustedBy = () => {
  const companies = [
    { name: 'SQUARE', icon: <SiSquare className="text-lg md:text-xl" /> },
    { name: 'MANILA', icon: <SiLinear className="text-lg md:text-xl" /> },
    { name: 'WIB', icon: <SiWebflow className="text-lg md:text-xl" /> },
    { name: 'GITLAB', icon: <SiGitlab className="text-lg md:text-xl" /> },
    { name: 'FRAMER', icon: <SiFramer className="text-lg md:text-xl" /> },
    { name: 'SUPABASE', icon: <SiSupabase className="text-lg md:text-xl" /> },
    { name: 'STRIPE', icon: <SiStripe className="text-lg md:text-xl" /> },
    { name: 'VERCEL', icon: <SiVercel className="text-lg md:text-xl" /> },
    { name: 'SLACK', icon: <SiSlack className="text-lg md:text-xl" /> },
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 text-center space-y-8">
      
      <h2 className="text-sm md:text-base uppercase tracking-[0.2em] text-zinc-500 font-medium">
        Trusted by 100+ forward-thinking businesses
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-10 gap-x-8 max-w-5xl mx-auto pt-4 justify-items-center items-center">
        {companies.map((company, index) => (
          <div 
            key={index} 
            className="flex items-center gap-2 text-zinc-500/60 hover:text-white transition-all duration-300 transform hover:scale-105 select-none font-sans text-xs md:text-sm font-semibold tracking-widest group cursor-pointer"
          >
            <span className="group-hover:text-indigo-400 transition-colors duration-300">
              {company.icon}
            </span>
            
            <span>{company.name}</span>
          </div>
        ))}
      </div>

    </section>
  );
};

export default TrustedBy;