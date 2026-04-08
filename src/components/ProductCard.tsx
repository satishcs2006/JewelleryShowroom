import { motion } from 'motion/react';
import { Heart, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {product.isFeatured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-gold-500 text-neutral-950 text-[10px] font-bold uppercase tracking-widest">
            Featured
          </div>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-gold-500 hover:text-neutral-950 transition-colors">
            <Heart size={18} />
          </button>
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-gold-500 hover:text-neutral-950 transition-colors">
            <Plus size={18} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-neutral-950/60 backdrop-blur-sm">
          <button className="w-full py-3 border border-gold-400 text-gold-400 text-xs font-bold uppercase tracking-widest hover:bg-gold-400 hover:text-neutral-950 transition-colors">
            Quick View
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-lg font-serif mb-1 group-hover:text-gold-400 transition-colors">{product.name}</h3>
          <p className="text-neutral-500 text-xs uppercase tracking-widest">{product.material}</p>
        </div>
        <p className="text-gold-400 font-medium">${product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}
