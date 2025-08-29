import React from 'react';
import { Home, Compass, Hammer, Shield, Lightbulb, Recycle, Zap, Layers } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const services = [
  {
    icon: Compass,
    title: 'Architectural Design',
    description: 'Custom architectural plans tailored to your vision with cutting-edge 3D modeling.'
  },
  {
    icon: Home,
    title: 'Timber Construction', 
    description: 'Expert construction using premium glued laminated timber and modern techniques.'
  },
  {
    icon: Lightbulb,
    title: 'Interior Design',
    description: 'Complete interior design services creating harmonious living spaces.'
  },
  {
    icon: Recycle,
    title: 'Sustainable Building',
    description: 'Eco-friendly construction practices with renewable materials.'
  },
  {
    icon: Hammer,
    title: 'Project Management',
    description: 'Full project oversight from conception to completion.'
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Rigorous quality control and comprehensive warranties.'
  },
  {
    icon: Zap,
    title: 'Smart Integration',
    description: 'Advanced home automation systems for modern living.'
  },
  {
    icon: Layers,
    title: '3D Visualization',
    description: 'Photorealistic 3D renderings and virtual reality walkthroughs.'
  }
];

const ServicesSection = () => {
  const { theme } = useTheme();

  return (
    <section id="services" className={`py-24 relative overflow-hidden transition-all duration-700 ${
      theme === 'light' 
        ? 'bg-gradient-to-b from-gray-100 to-white' 
        : 'bg-gradient-to-b from-gray-900 to-black'
    }`}>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-6 transition-colors duration-700 ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent' 
              : 'text-white'
          }`}>
            Our Services
          </h2>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Comprehensive services to bring your architectural vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group"
            >
              <div className={`rounded-xl p-6 h-full transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                theme === 'light' 
                  ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-lg' 
                  : 'bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15'
              }`}>
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${
                  theme === 'light' 
                    ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 group-hover:from-blue-100 group-hover:to-purple-100' 
                    : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                }`}>
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h3 className={`text-xl font-bold mb-3 transition-colors duration-700 ${
                  theme === 'light' ? 'text-gray-900' : 'text-white'
                }`}>
                  {service.title}
                </h3>
                
                <p className={`leading-relaxed transition-colors duration-700 ${
                  theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                }`}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;