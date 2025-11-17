
import { Award, BookOpen, Code, Database, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';

const About = () => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.querySelector('#about');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <section id="about" className="section-padding bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full -ml-48 -mb-48 opacity-70"></div>
      
      <div className="container-custom relative z-10">
        <h2 className={`section-title ${isInView ? 'animate-fade-in' : ''}`}>About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className={`transform ${isInView ? 'animate-slide-up' : 'opacity-0'}`} style={{transitionDelay: '100ms'}}>
            <p className="text-gray-700 mb-6 leading-relaxed">
              I am a skilled Software Engineer with hands-on experience in Laravel and PHP, specializing in 
              building scalable, high-performance web applications. I am passionate about clean code, 
              problem-solving, and contributing to impactful tech solutions.
            </p>
            
            <div className="flex items-center gap-4 mb-6 hover:transform hover:translate-x-2 transition-transform duration-300 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-md group-hover:shadow-lg transition-all">
                <Globe size={24} />
              </div>
              <div>
                <h6 className="font-semibold text-blue-600">Location</h6>
                <p className="text-gray-600">Magura Kishorgonj, Nilphamari, Rangpur, Bangladesh</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mb-6 hover:transform hover:translate-x-2 transition-transform duration-300 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-md group-hover:shadow-lg transition-all">
                <Code size={24} />
              </div>
              <div>
                <h6 className="font-semibold text-blue-600">Experience</h6>
                <p className="text-gray-600">2+ years in Laravel & PHP Development</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 hover:transform hover:translate-x-2 transition-transform duration-300 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-md group-hover:shadow-lg transition-all">
                <Database size={24} />
              </div>
              <div>
                <h6 className="font-semibold text-blue-600">Projects</h6>
                <p className="text-gray-600">Worked on 6+ major projects</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className={`text-xl font-semibold mb-6 ${isInView ? 'animate-fade-in' : 'opacity-0'}`} style={{transitionDelay: '300ms'}}>Key Strengths</h4>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className={`glass-card p-5 perspective-1000 preserve-3d transform ${isInView ? 'animate-slide-up' : 'opacity-0'}`} style={{transitionDelay: '400ms'}}>
                <div className="flex items-center gap-3 mb-3">
                  <Award className="text-blue-600 animate-float" size={24} />
                  <h6 className="font-medium text-blue-600">Problem-solving</h6>
                </div>
                <p className="text-gray-600">Strong problem-solving and analytical skills to tackle complex challenges.</p>
              </div>
              
              <div className={`glass-card p-5 perspective-1000 preserve-3d transform ${isInView ? 'animate-slide-up' : 'opacity-0'}`} style={{transitionDelay: '500ms'}}>
                <div className="flex items-center gap-3 mb-3">
                  <BookOpen className="text-blue-600 animate-float animate-delay-100" size={24} />
                  <h6 className="font-medium text-blue-600">Communication</h6>
                </div>
                <p className="text-gray-600">Effective communication and teamwork abilities for successful collaboration.</p>
              </div>
              
              <div className={`glass-card p-5 perspective-1000 preserve-3d transform ${isInView ? 'animate-slide-up' : 'opacity-0'}`} style={{transitionDelay: '600ms'}}>
                <div className="flex items-center gap-3 mb-3">
                  <Code className="text-blue-600 animate-float animate-delay-200" size={24} />
                  <h6 className="font-medium text-blue-600">Web Development</h6>
                </div>
                <p className="text-gray-600">Proficient in developing scalable, secure web applications with the latest technologies.</p>
              </div>
              
              <div className={`glass-card p-5 perspective-1000 preserve-3d transform ${isInView ? 'animate-slide-up' : 'opacity-0'}`} style={{transitionDelay: '700ms'}}>
                <div className="flex items-center gap-3 mb-3">
                  <Database className="text-blue-600 animate-float animate-delay-300" size={24} />
                  <h6 className="font-medium text-blue-600">Adaptability</h6>
                </div>
                <p className="text-gray-600">Adept at learning and adapting to new technologies and environments quickly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
