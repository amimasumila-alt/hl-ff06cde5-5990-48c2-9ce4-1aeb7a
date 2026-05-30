import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-primary/10 via-background-primary to-background-primary pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10"
      >
        <p className="text-accent-primary tracking-[0.3em] uppercase text-sm mb-4">IKTAJ GROUP PRESENTS</p>
        <h1 className="text-7xl md:text-9xl font-display font-bold uppercase tracking-tighter mb-6">
          SB TRADEX
        </h1>
        <p className="text-text-secondary text-xl tracking-widest uppercase mb-10">
          Where Capital Meets Conviction
        </p>
        <Button className="border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-background-primary">
          Enter The Platform
        </Button>
      </motion.div>
      
      <div className="absolute bottom-10 animate-bounce text-text-muted">
        Scroll to explore
      </div>
    </section>
  );
};
