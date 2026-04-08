import { motion } from 'motion/react';
import { ShoppingBag, Search, Menu, Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-neutral-950/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center gap-8">
        <button className="lg:hidden text-neutral-400 hover:text-white transition-colors">
          <Menu size={24} />
        </button>
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-widest uppercase text-neutral-400">
          <a href="#" className="hover:text-gold-400 transition-colors">Collections</a>
          <a href="#" className="hover:text-gold-400 transition-colors">Bespoke</a>
          <a href="#" className="hover:text-gold-400 transition-colors">Heritage</a>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="text-2xl font-serif tracking-[0.2em] uppercase gold-text-gradient">
          Aura & Glimmer
        </h1>
      </div>

      <div className="flex items-center gap-6 text-neutral-400">
        <button className="hover:text-gold-400 transition-colors hidden sm:block">
          <Search size={20} />
        </button>
        <button className="hover:text-gold-400 transition-colors relative">
          <Heart size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold-500 rounded-full" />
        </button>
        <button className="hover:text-gold-400 transition-colors relative">
          <ShoppingBag size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold-500 rounded-full" />
        </button>
      </div>
    </motion.nav>
  );
}
