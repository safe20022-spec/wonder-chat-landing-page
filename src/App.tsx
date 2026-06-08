import { lazy, Suspense } from 'react';

import Navbar from './sections/Navbar';
import Hero from './sections/Hero';

const CoreSolution = lazy(() => import('./sections/CoreSolution'));
const TrustedBy = lazy(() => import('./sections/TrustedBy'));
const BentoGrid = lazy(() => import('./sections/BentoGrid'));
const Pricing = lazy(() => import('./sections/Pricing'));
const Contact = lazy(() => import('./sections/Contact'));
const FAQ = lazy(() => import('./sections/FAQ'));
const CTA = lazy(() => import('./sections/CTA'));
const Footer = lazy(() => import('./sections/Footer'));

const AuthModal = lazy(() => import('./components/AuthModal'));
const DemoModal = lazy(() => import('./components/DemoModal'));

const SectionLoader = () => (
  <div className="h-40 flex items-center justify-center text-zinc-600 font-mono text-xs tracking-widest uppercase">
    <div className="w-4 h-4 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mr-2" />
    Loading Matrix...
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen bg-[#030014] text-white font-sans antialiased relative overflow-x-clip">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] purple-glow pointer-events-none z-0" />

      <Suspense fallback={null}>
        <AuthModal />
        <DemoModal />
      </Suspense>

      <Navbar />
      
      <Hero />

      <main className="relative z-10 flex flex-col min-h-screen overflow-x-hidden">
        <Suspense fallback={<SectionLoader />}>
          <CoreSolution />
          <TrustedBy />
          <BentoGrid />
          <Pricing />
          <Contact />
          <FAQ />
          <CTA />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;