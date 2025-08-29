import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: ''
  });
  const { theme } = useTheme();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className={`py-24 relative overflow-hidden transition-all duration-700 ${
      theme === 'light' 
        ? 'bg-gradient-to-b from-white to-gray-50' 
        : 'bg-gradient-to-b from-black to-gray-900'
    }`}>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-6 transition-colors duration-700 ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent' 
              : 'text-white'
          }`}>
            Start Your Project
          </h2>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Ready to bring your architectural vision to life? Let's discuss your project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className={`rounded-2xl p-8 transition-all duration-700 ${
              theme === 'light' 
                ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-xl' 
                : 'bg-white/10 backdrop-blur-xl border border-white/20'
            }`}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={`block text-sm font-medium mb-2 transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-700' : 'text-white/90'
                    }`}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 ${
                        theme === 'light' 
                          ? 'bg-gray-50/80 backdrop-blur-xl border border-gray-200 text-gray-900 placeholder-gray-500' 
                          : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60'
                      }`}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className={`block text-sm font-medium mb-2 transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-700' : 'text-white/90'
                    }`}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 ${
                        theme === 'light' 
                          ? 'bg-gray-50/80 backdrop-blur-xl border border-gray-200 text-gray-900 placeholder-gray-500' 
                          : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60'
                      }`}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="project" className={`block text-sm font-medium mb-2 transition-colors duration-700 ${
                    theme === 'light' ? 'text-gray-700' : 'text-white/90'
                  }`}>
                    Project Type
                  </label>
                  <select
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 ${
                      theme === 'light' 
                        ? 'bg-gray-50/80 backdrop-blur-xl border border-gray-200 text-gray-900' 
                        : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white'
                    }`}
                    required
                  >
                    <option value="" className={theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}>Select a project type</option>
                    <option value="residential" className={theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}>Residential Home</option>
                    <option value="luxury" className={theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}>Luxury Villa</option>
                    <option value="commercial" className={theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}>Commercial Building</option>
                    <option value="renovation" className={theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}>Renovation Project</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 transition-colors duration-700 ${
                    theme === 'light' ? 'text-gray-700' : 'text-white/90'
                  }`}>
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 resize-none ${
                      theme === 'light' 
                        ? 'bg-gray-50/80 backdrop-blur-xl border border-gray-200 text-gray-900 placeholder-gray-500' 
                        : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-white/60'
                    }`}
                    placeholder="Tell us about your vision, budget, timeline, and requirements..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`w-full px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center space-x-2 ${
                    theme === 'light' 
                      ? 'bg-gradient-to-r from-gray-800 to-gray-900 text-white' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  }`}
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className={`rounded-2xl p-8 transition-all duration-700 ${
              theme === 'light' 
                ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-xl' 
                : 'bg-white/10 backdrop-blur-xl border border-white/20'
            }`}>
              <h3 className={`text-2xl font-bold mb-8 transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-900' : 'text-white'
              }`}>
                Get in Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-700 ${
                    theme === 'light' 
                      ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700' 
                      : 'bg-gradient-to-br from-blue-400 to-blue-600 text-white'
                  }`}>
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`font-semibold mb-1 transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    }`}>Phone</h4>
                    <p className={`transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                    }`}>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-700 ${
                    theme === 'light' 
                      ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700' 
                      : 'bg-gradient-to-br from-purple-400 to-purple-600 text-white'
                  }`}>
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`font-semibold mb-1 transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    }`}>Email</h4>
                    <p className={`transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                    }`}>info@woodland.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-700 ${
                    theme === 'light' 
                      ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700' 
                      : 'bg-gradient-to-br from-green-400 to-green-600 text-white'
                  }`}>
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`font-semibold mb-1 transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    }`}>Office</h4>
                    <p className={`transition-colors duration-700 ${
                      theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                    }`}>
                      123 Architecture Boulevard<br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl p-6 transition-all duration-700 ${
              theme === 'light' 
                ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-xl' 
                : 'bg-white/10 backdrop-blur-xl border border-white/20'
            }`}>
              <h4 className={`font-semibold mb-4 flex items-center space-x-2 transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-900' : 'text-white'
              }`}>
                <Calendar className="w-5 h-5" />
                <span>Office Hours</span>
              </h4>
              <div className={`space-y-2 transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}>
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-red-500">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;