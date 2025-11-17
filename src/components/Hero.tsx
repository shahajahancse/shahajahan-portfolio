
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
      
      const x = (clientX - left) / width;
      const y = (clientY - top) / height;
      
      // Update gradient position
      const gradientElement = document.getElementById('hero-gradient');
      if (gradientElement) {
        gradientElement.style.background = `radial-gradient(
          circle at ${x * 100}% ${y * 100}%,
          rgba(59, 130, 246, 0.15),
          rgba(255, 255, 255, 0) 70%
        )`;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="min-h-screen flex items-center pt-16 bg-white relative overflow-hidden">
      {/* Interactive background gradient */}
      <div id="hero-gradient" className="absolute inset-0 pointer-events-none"></div>
      
      {/* Background patterns */}
      <div className="absolute inset-0 bg-pattern opacity-30"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="font-bold mb-2 text-4xl md:text-5xl lg:text-6xl animate-fade-in">
              MD. <span className="gradient-text">AHADUZZAMAN</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 mb-6 animate-slide-up animate-delay-100">
              Aspiring Software Engineer
            </h2>
            <p className="text-gray-700 mb-8 max-w-md mx-auto md:mx-0 animate-slide-up animate-delay-200">
              Skilled Software Engineer with hands-on experience in Laravel and PHP, 
              specializing in building scalable, high-performance web applications. 
              Passionate about clean code, problem-solving, and contributing to impactful tech solutions.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8 animate-slide-up animate-delay-300">
              <a href="https://github.com/ahaduzzamanapon" target="_blank" rel="noopener noreferrer" 
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-full transition-all hover:shadow-lg">
                <Github size={18} className="animate-float animate-delay-100"/>
                <span>GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/ahaduzzamanapon/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-full transition-all hover:shadow-lg">
                <Linkedin size={18} className="animate-float animate-delay-200"/>
                <span>LinkedIn</span>
              </a>
              <a href="mailto:ahaduzzamanapon@gmail.com"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-all hover:shadow-lg">
                <Mail size={18} className="animate-float animate-delay-300"/>
                <span>Email</span>
              </a>
              <a href="tel:+8801737155233"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full transition-all hover:shadow-lg">
                <Phone size={18} className="animate-float animate-delay-400"/>
                <span>Call</span>
              </a>
            </div>
            
            <div className="flex justify-center md:justify-start gap-4 animate-slide-up animate-delay-400">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white px-6 transform transition-transform hover:translate-y-[-5px] hover:shadow-lg">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="outline" asChild className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 transform transition-transform hover:translate-y-[-5px] hover:shadow-lg">
                <a href="#projects">View Projects</a>
              </Button>
            </div>
          </div>
          
          <div className="hidden md:block relative">
            <div className="w-full h-80 md:h-96 lg:h-[500px] bg-gradient-to-br from-blue-500 to-blue-700 rounded-full blur-[100px] opacity-20 absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
            <div className="relative z-10 border-8 border-white rounded-full shadow-xl overflow-hidden w-64 h-64 md:w-80 md:h-80 mx-auto animate-float">
              <img 
                src="assets/ahaduzzaman.png" 
                alt="MD. AHADUZZAMAN" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/10 rounded-full animate-float animate-delay-200"></div>
            <div className="absolute bottom-10 left-10 w-12 h-12 bg-blue-600/10 rounded-full animate-float animate-delay-300"></div>
            <div className="absolute top-40 right-20 w-8 h-8 bg-blue-600/10 rounded-full animate-float animate-delay-400"></div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-gray-600">
            <span className="mb-2">Scroll Down</span>
            <div className="scroll-indicator"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
