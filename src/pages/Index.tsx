
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const Index = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    // Add intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.1 });

    // Target all sections for animation
    document.querySelectorAll('section').forEach(section => {
      section.classList.add('animate-on-scroll');
      observer.observe(section);
    });

    // Add additional 3D effects to elements
    document.querySelectorAll('.card-hover, .project-card').forEach(el => {
      el.classList.add('preserve-3d');
    });

    // Handle scroll to top button visibility
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };

    // Create animated background particles
    const createParticles = () => {
      const particlesContainer = document.createElement('div');
      particlesContainer.className = 'fixed inset-0 pointer-events-none z-0';
      document.body.appendChild(particlesContainer);
      
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 6 + 2;
        particle.className = 'absolute rounded-full bg-blue-500/10';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 60 + 20}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.opacity = `${Math.random() * 0.5 + 0.1}`;
        particle.style.animation = `floatAnimation ${Math.random() * 20 + 10}s linear infinite`;
        particlesContainer.appendChild(particle);
      }
    };

    createParticles();
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />

      {/* Scroll to top button */}
      <Button 
        className={`fixed right-6 bottom-6 z-50 rounded-full w-12 h-12 shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 transform transition-all duration-300 ${
          showScrollButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        onClick={scrollToTop}
      >
        <ArrowUp size={20} className="animate-bounce" />
      </Button>
    </div>
  );
};

export default Index;
