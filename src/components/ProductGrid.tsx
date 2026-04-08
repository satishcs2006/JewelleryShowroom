import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  return (
    <section className="py-24 px-6 bg-neutral-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block"
          >
            New Arrivals
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            The <span className="italic">Curated</span> Selection
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="w-24 h-px bg-gold-500 mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="px-12 py-4 border border-white/20 hover:bg-white/5 transition-colors tracking-widest uppercase text-sm font-medium">
            Discover More
          </button>
        </div>
      </div>
    </section>
  );
}
