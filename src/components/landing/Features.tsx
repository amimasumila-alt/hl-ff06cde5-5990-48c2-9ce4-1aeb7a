import { Card } from '../ui/Card';
import { Target, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Market Intel',
    description: 'Deep-dive analysis beyond the noise, providing structural clarity on global markets.',
  },
  {
    icon: Zap,
    title: 'Precision Signals',
    description: 'High-probability trade setups with engineered entry, stop-loss, and take-profit targets.',
  },
  {
    icon: Shield,
    title: 'Wealth Architecture',
    description: 'Strategic portfolio management to build, protect, and scale capital.',
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold uppercase tracking-tighter mb-16 text-center">
          Not a Signal. A System.
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center text-center">
              <feature.icon className="w-12 h-12 text-accent-primary mb-6" />
              <h3 className="text-xl font-display font-bold uppercase mb-4">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
