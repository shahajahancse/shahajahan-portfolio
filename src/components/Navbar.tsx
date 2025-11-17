
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Handle navbar visibility (hide on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavVisible(false);
      } else {
        setIsNavVisible(true);
      }
      
      // Update scroll state
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      setLastScrollY(currentScrollY);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            if (activeSection !== section) {
              setActiveSection(section);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, lastScrollY]);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
      } ${isNavVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <nav className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="text-xl font-bold relative group">
            <span className="gradient-text-multi">MD.</span>
            <span className="text-gray-800">AHADUZZAMAN</span>
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className={`transition-colors relative ${activeSection === 'about' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              About
              {activeSection === 'about' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
            <a href="#experience" className={`transition-colors relative ${activeSection === 'experience' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              Experience
              {activeSection === 'experience' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
            <a href="#projects" className={`transition-colors relative ${activeSection === 'projects' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              Projects
              {activeSection === 'projects' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
            <a href="#skills" className={`transition-colors relative ${activeSection === 'skills' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              Skills
              {activeSection === 'skills' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
            <a href="#education" className={`transition-colors relative ${activeSection === 'education' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              Education
              {activeSection === 'education' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
            <a href="#contact" className={`transition-colors relative ${activeSection === 'contact' ? 'text-blue-600' : 'hover:text-blue-600'}`}>
              Contact
              {activeSection === 'contact' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              )}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700 hover:text-blue-600 transition-colors" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg animate-fade-in">
            <div className="flex flex-col py-4">
              <a href="#about" className={`px-4 py-2 ${activeSection === 'about' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>About</a>
              <a href="#experience" className={`px-4 py-2 ${activeSection === 'experience' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>Experience</a>
              <a href="#projects" className={`px-4 py-2 ${activeSection === 'projects' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>Projects</a>
              <a href="#skills" className={`px-4 py-2 ${activeSection === 'skills' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>Skills</a>
              <a href="#education" className={`px-4 py-2 ${activeSection === 'education' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>Education</a>
              <a href="#contact" className={`px-4 py-2 ${activeSection === 'contact' ? 'text-blue-600 bg-blue-50' : 'hover:bg-gray-100'}`} onClick={toggleMenu}>Contact</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
