import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const tiers = [
  { name: 'Observer', price: 'Free' },
  { name: 'Strategist', price: '499', highlighted: true },
  { name: 'Architect', price: '1,999' },
];

export const Pricing = () => {
  return (
    <section className="py-24 px-8 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold uppercase tracking-tighter mb-16 text-center">
          Membership Tiers
        </h2>
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`p-10 ${tier.highlighted ? 'border-accent-primary shadow-[0_0_30px_rgba(197,162,62,0.2)] scale-105' : ''}`}
            >
              <h3 className="text-2xl font-display uppercase mb-4">{tier.name}</h3>
              <p className="text-5xl font-mono mb-8">${tier.price}</p>
              <Button className="w-full" variant={tier.highlighted ? 'primary' : 'outline'}>
                Select Plan
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
