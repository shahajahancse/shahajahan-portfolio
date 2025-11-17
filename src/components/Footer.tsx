
import { Github, Linkedin, Mail, Phone, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white py-12 relative">
      {/* Back to top button */}
      <Button 
        onClick={scrollToTop} 
        className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-lg"
        size="icon"
      >
        <ChevronUp size={20} />
      </Button>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#" className="text-2xl font-bold">
              MD.<span className="text-blue-400">AHADUZZAMAN</span>
            </a>
            <p className="text-gray-400 mt-1">Software Engineer</p>
            <div className="flex space-x-4 mt-4 justify-center md:justify-start">
              <a href="https://github.com/ahaduzzamanapon" target="_blank" rel="noopener noreferrer" 
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition-colors">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/ahaduzzamanapon/" target="_blank" rel="noopener noreferrer" 
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:ahaduzzamanapon@gmail.com" 
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition-colors">
                <Mail size={18} />
              </a>
              <a href="tel:+8801737155233" 
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition-colors">
                <Phone size={18} />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="text-lg font-medium mb-4 text-blue-400">Navigate</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-gray-300 hover:text-white transition-colors">About</a>
                <a href="#experience" className="block text-gray-300 hover:text-white transition-colors">Experience</a>
                <a href="#projects" className="block text-gray-300 hover:text-white transition-colors">Projects</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium mb-4 text-blue-400">Resources</h4>
              <div className="space-y-2">
                <a href="#skills" className="block text-gray-300 hover:text-white transition-colors">Skills</a>
                <a href="#education" className="block text-gray-300 hover:text-white transition-colors">Education</a>
                <a href="#contact" className="block text-gray-300 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
            
            <div className="col-span-2 md:col-span-1 mt-6 md:mt-0">
              <h4 className="text-lg font-medium mb-4 text-blue-400">Contact</h4>
              <p className="text-gray-300 mb-2">Magura Kishorgonj, Nilphamari</p>
              <p className="text-gray-300 mb-2">Rangpur, Bangladesh</p>
              <p className="text-gray-300">+880-1737155233</p>
            </div>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        <div className="text-center">
          <p className="text-gray-400">&copy; {new Date().getFullYear()} MD. AHADUZZAMAN. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Designed & Developed with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
