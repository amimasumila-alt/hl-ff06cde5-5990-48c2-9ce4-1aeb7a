import { motion } from 'framer-motion';

const data = [
  { pair: 'BTC/USD', price: '94,200', change: '+2.4%' },
  { pair: 'ETH/USD', price: '3,100', change: '-1.2%' },
  { pair: 'GOLD/USD', price: '2,650', change: '+0.8%' },
  { pair: 'SPX/USD', price: '5,980', change: '+0.3%' },
  { pair: 'XAU/USD', price: '2,650', change: '+0.8%' },
];

export const Marquee = () => {
  return (
    <div className="bg-background-secondary border-y border-border-subtle py-3 overflow-hidden">
      <motion.div
        className="flex space-x-12 whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
      >
        {[...data, ...data].map((item, index) => (
          <div key={index} className="flex items-center space-x-2 font-mono text-sm">
            <span className="text-text-primary">{item.pair}</span>
            <span className="text-text-secondary">{item.price}</span>
            <span className={item.change.startsWith('+') ? 'text-status-profit' : 'text-status-loss'}>
              {item.change}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
