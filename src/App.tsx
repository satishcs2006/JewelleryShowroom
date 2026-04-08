/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 selection:bg-gold-500 selection:text-neutral-950">
      <Navbar />
      <main>
        <Hero />
        <CategorySection />
        
        {/* Featured Collection Banner */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/bespoke-jewellery/1920/1080?grayscale" 
              alt="Bespoke Jewellery"
              className="w-full h-full object-cover opacity-30"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-neutral-950/40" />
          </div>
          <div className="relative z-10 text-center px-6 max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              The <span className="italic">Bespoke</span> Experience
            </h2>
            <p className="text-neutral-400 text-lg mb-10 font-light leading-relaxed">
              Collaborate with our master artisans to create a one-of-a-kind 
              masterpiece that tells your unique story.
            </p>
            <button className="px-10 py-4 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-neutral-950 transition-all font-semibold tracking-widest uppercase text-sm">
              Start Your Journey
            </button>
          </div>
        </section>

        <ProductGrid />

        {/* Newsletter Section */}
        <section className="py-24 px-6 bg-neutral-900 border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Join the <span className="italic">Inner Circle</span></h2>
            <p className="text-neutral-400 mb-10 font-light">
              Receive exclusive invitations to private viewings and early access to 
              our most rare collections.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 bg-neutral-950 border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button className="px-8 py-4 gold-gradient text-neutral-950 font-bold tracking-widest uppercase text-xs hover:scale-105 transition-transform">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

