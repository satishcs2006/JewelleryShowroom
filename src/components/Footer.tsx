import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif tracking-[0.2em] uppercase gold-text-gradient mb-8">
              Aura & Glimmer
            </h2>
            <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8">
              Crafting excellence since 1924. Our heritage is built on a foundation 
              of uncompromising quality and the pursuit of absolute beauty.
            </p>
            <div className="flex gap-6 text-neutral-500">
              <a href="#" className="hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium uppercase tracking-widest text-sm mb-8">Collections</h3>
            <ul className="space-y-4 text-neutral-400 text-sm font-light">
              <li><a href="#" className="hover:text-gold-400 transition-colors">High Jewellery</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Engagement Rings</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Wedding Bands</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Luxury Watches</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Gifts for Her</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium uppercase tracking-widest text-sm mb-8">Services</h3>
            <ul className="space-y-4 text-neutral-400 text-sm font-light">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Bespoke Design</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Jewellery Care</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Valuations</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Book an Appointment</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium uppercase tracking-widest text-sm mb-8">Contact</h3>
            <ul className="space-y-6 text-neutral-400 text-sm font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-gold-500 shrink-0" />
                <span>124 New Bond Street,<br />Mayfair, London W1S 1DX</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>+44 (0) 20 7123 4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span>concierge@auraglimmer.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-xs tracking-widest uppercase">
            © 2026 Aura & Glimmer. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-neutral-500 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
