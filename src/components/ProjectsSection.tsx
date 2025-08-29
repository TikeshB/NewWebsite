import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const projects = [
  {
    id: 1,
    name: "Albatross",
    description: "Luxury home with glued laminated timber",
    image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    location: "California",
    year: "2024"
  },
  {
    id: 2,
    name: "Renaissance", 
    description: "Contemporary design with natural elements",
    image: "https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    location: "Oregon",
    year: "2024"
  },
  {
    id: 3,
    name: "Barminka",
    description: "Minimalist architecture with panoramic views",
    image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    location: "Colorado", 
    year: "2023"
  },
  {
    id: 4,
    name: "Venice",
    description: "Sustainable timber construction",
    image: "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    location: "Washington",
    year: "2023"
  },
  {
    id: 5,
    name: "Saint Tropez",
    description: "Modern timber home with glass facades", 
    image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    location: "Montana",
    year: "2024"
  },
  {
    id: 6,
    name: "San City",
    description: "Luxury timber construction with premium finishes",
    image: "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop", 
    location: "Vermont",
    year: "2024"
  }
];

const ProjectsSection = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      
      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const elementTop = rect.top + scrollY;
          const elementHeight = rect.height;
          const windowHeight = window.innerHeight;
          
          const scrollProgress = (scrollY + windowHeight - elementTop) / (windowHeight + elementHeight);
          const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
          
          const parallaxY = (clampedProgress - 0.5) * 100;
          const scaleEffect = 1 + (Math.sin(clampedProgress * Math.PI) * 0.1);
          
          const imageElement = ref.querySelector('.parallax-image') as HTMLElement;
          if (imageElement) {
            imageElement.style.transform = `translateY(${parallaxY}px) scale(${scaleEffect})`;
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="projects" className={`py-24 relative overflow-hidden transition-all duration-700 ${
      theme === 'light' 
        ? 'bg-gradient-to-b from-gray-50 to-gray-100' 
        : 'bg-gradient-to-b from-gray-900 to-black'
    }`}>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-6 transition-colors duration-700 ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent' 
              : 'text-white'
          }`}>
            Featured Projects
          </h2>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Discover our portfolio of exceptional architectural masterpieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              ref={el => projectRefs.current[index] = el}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className={`relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
                theme === 'light' 
                  ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-lg' 
                  : 'bg-white/10 backdrop-blur-xl border border-white/20'
              }`}>
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.name}
                    className="parallax-image w-full h-full object-cover transition-all duration-700"
                  />
                  
                  <div className={`absolute inset-0 transition-all duration-500 ${
                    hoveredProject === project.id 
                      ? 'bg-gradient-to-t from-black/70 via-black/30 to-transparent'
                      : 'bg-gradient-to-t from-black/50 via-black/20 to-transparent'
                  }`} />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className={`backdrop-blur-xl rounded-xl p-4 transition-all duration-500 ${
                      theme === 'light' 
                        ? 'bg-white/90 border border-gray-200/50' 
                        : 'bg-white/10 border border-white/20'
                    }`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className={`flex items-center space-x-1 ${
                            theme === 'light' ? 'text-gray-600' : 'text-blue-400'
                          }`}>
                            <MapPin className="w-4 h-4" />
                            <span>{project.location}</span>
                          </div>
                          <div className={`flex items-center space-x-1 ${
                            theme === 'light' ? 'text-gray-600' : 'text-blue-400'
                          }`}>
                            <Calendar className="w-4 h-4" />
                            <span>{project.year}</span>
                          </div>
                        </div>
                      </div>
                      
                      <h3 className={`text-2xl font-bold mb-2 transition-colors duration-700 ${
                        theme === 'light' ? 'text-gray-900' : 'text-white'
                      }`}>{project.name}</h3>
                      <p className={`transition-colors duration-700 ${
                        theme === 'light' ? 'text-gray-700' : 'text-gray-200'
                      }`}>{project.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;