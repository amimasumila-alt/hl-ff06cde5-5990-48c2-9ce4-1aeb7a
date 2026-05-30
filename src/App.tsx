import { Hero } from './components/landing/Hero';
import { Features } from './components/landing/Features';
import { Pricing } from './components/landing/Pricing';
import { Marquee } from './components/landing/Marquee';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Marquee />
      <Features />
      <Pricing />
      
      <footer className="py-12 text-center text-text-muted text-sm border-t border-border-subtle">
        <p>&copy; {new Date().getFullYear()} IKTAJ GROUP. All rights reserved.</p>
        <p className="mt-2 tracking-widest uppercase text-xs">Architect of Wealth</p>
      </footer>
    </div>
  );
}

export default App;
