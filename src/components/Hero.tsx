import React, { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        heroRef.current.style.transform = `translateY(${parallax}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div ref={heroRef} className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Modern architectural excellence"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight text-white">
          We don't build houses,
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            we build better life
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
          Premium architectural design and construction services for discerning clients
        </p>

        {/* Professional Search Interface */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Style</label>
              <select className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="modern" className="bg-gray-800 text-white">Modern</option>
                <option value="contemporary" className="bg-gray-800 text-white">Contemporary</option>
                <option value="minimalist" className="bg-gray-800 text-white">Minimalist</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Technology</label>
              <select className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="clt" className="bg-gray-800 text-white">CLT Wood</option>
                <option value="timber" className="bg-gray-800 text-white">Timber Frame</option>
                <option value="hybrid" className="bg-gray-800 text-white">Hybrid</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Area</label>
              <select className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="200-300" className="bg-gray-800 text-white">200-300 m²</option>
                <option value="300-400" className="bg-gray-800 text-white">300-400 m²</option>
                <option value="400+" className="bg-gray-800 text-white">400+ m²</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-white/90">Stories</label>
              <select className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="1" className="bg-gray-800 text-white">1 Story</option>
                <option value="2" className="bg-gray-800 text-white">2 Stories</option>
                <option value="3+" className="bg-gray-800 text-white">3+ Stories</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;