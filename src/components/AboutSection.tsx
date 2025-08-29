import React, { useEffect, useRef } from 'react';
import { Award, Users, Clock, Leaf } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const stats = [
  { icon: Award, label: 'Awards Won', value: '25+' },
  { icon: Users, label: 'Happy Clients', value: '150+' },
  { icon: Clock, label: 'Years Experience', value: '12' },
  { icon: Leaf, label: 'Eco Projects', value: '90%' },
];

const AboutSection = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        imageRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className={`py-24 relative overflow-hidden transition-all duration-700 ${
      theme === 'light' 
        ? 'bg-gradient-to-b from-white to-gray-50' 
        : 'bg-gradient-to-b from-black to-gray-900'
    }`}>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className={`text-4xl md:text-6xl font-bold mb-8 leading-tight transition-colors duration-700 ${
              theme === 'light' 
                ? 'bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent' 
                : 'text-white'
            }`}>
              Building Dreams with
              <span className={`block ${
                theme === 'light' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent' 
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600'
              }`}>
                Sustainable Excellence
              </span>
            </h2>
            
            <p className={`text-lg mb-8 leading-relaxed transition-colors duration-700 ${
              theme === 'light' ? 'text-gray-600' : 'text-gray-300'
            }`}>
              For over a decade, we've been at the forefront of sustainable timber architecture, 
              creating homes that harmonize with nature while delivering uncompromising luxury.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <div className={`rounded-xl p-6 h-full transition-all duration-500 hover:scale-105 ${
                    theme === 'light' 
                      ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-lg hover:shadow-xl' 
                      : 'bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15'
                  }`}>
                    <div className="flex justify-center mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 ${
                        theme === 'light' 
                          ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700' 
                          : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                      }`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className={`text-3xl font-bold mb-2 text-center transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    }`}>{stat.value}</div>
                    <div className={`text-sm text-center font-medium transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                    }`}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div ref={imageRef} className="relative z-10">
              <div className={`rounded-2xl p-3 transition-all duration-700 ${
                theme === 'light' 
                  ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-xl' 
                  : 'bg-white/10 backdrop-blur-xl border border-white/20'
              }`}>
                <img 
                  src="https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                  alt="Our craftsmanship"
                  className="rounded-xl w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;