
import { ExternalLink, Key } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Credentials {
  username?: string;
  password?: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  technologies?: string[];
  credentials?: Credentials;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  imageUrl,
  link,
  technologies = [],
  credentials
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [animationStarted, setAnimationStarted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const card = cardRef.current;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setMousePosition({ x, y });
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = ((x - centerX) / centerX) * 15; // Increased to 15 degrees rotation
      const rotateX = ((centerY - y) / centerY) * 15; // Increased to 15 degrees rotation
      
      setRotation({ x: rotateX, y: rotateY });
    }
  };

  const resetRotation = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  // Add a slight pulse animation to cards
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      if (!isHovered && cardRef.current) {
        cardRef.current.classList.add('pulse-once');
        setTimeout(() => {
          if (cardRef.current) {
            cardRef.current.classList.remove('pulse-once');
          }
        }, 1000);
      }
    }, 5000);

    return () => clearInterval(pulseInterval);
  }, [isHovered]);

  // Start animation when component mounts
  if (!animationStarted) {
    setTimeout(() => {
      setAnimationStarted(true);
    }, 100);
  }

  // Calculate gradient position for hover effect
  const gradientPosition = `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)`;

  return (
    <div 
      ref={cardRef}
      className={`project-card transition-all duration-500 perspective-2000 ${animationStarted ? 'animate-float' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={resetRotation}
      style={{
        transform: isHovered ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.05)` : 'rotateX(0) rotateY(0)',
        transition: 'transform 0.3s ease',
        transformStyle: 'preserve-3d',
      }}
    >
      <Card 
        className="overflow-hidden transition-all duration-500 group hover:shadow-2xl h-full preserve-3d relative"
        style={{ 
          background: isHovered ? gradientPosition : 'white',
          boxShadow: isHovered ? '0 30px 60px rgba(0,0,0,0.12)' : '0 10px 30px rgba(0,0,0,0.08)'
        }}
      >
        <div className="relative overflow-hidden h-48">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120" 
            style={{ 
              transform: isHovered ? 'translateZ(20px) scale(1.1)' : 'translateZ(0) scale(1)',
              transition: 'transform 0.7s ease-out'
            }}
          />
          
          <div 
            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end transition-all duration-300
                      ${isHovered ? 'opacity-100' : 'opacity-80'}`}
            style={{ 
              transform: isHovered ? 'translateZ(30px)' : 'translateZ(0)',
              transition: 'transform 0.4s ease-out'
            }}
          >
            <div className="p-4 w-full">
              <div className="flex justify-between items-center">
                <h4 className="text-white font-semibold truncate">{title}</h4>
                <div className="flex gap-2">
                  {credentials && (
                    <Popover>
                      <PopoverTrigger asChild>
                        <button 
                          className="text-white bg-green-600 hover:bg-green-500 p-2 rounded-full transform transition-transform duration-300 hover:scale-125 hover:rotate-12"
                          aria-label="View credentials"
                          style={{ 
                            transform: isHovered ? 'translateZ(40px)' : 'translateZ(0)',
                            boxShadow: isHovered ? '0 10px 20px rgba(0,0,0,0.2)' : 'none',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' 
                          }}
                        >
                          <Key size={16} />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80 animate-slide-up">
                        <div className="space-y-2">
                          <h4 className="font-medium text-blue-600">Demo Credentials</h4>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="text-sm">
                              <span className="font-medium">Username:</span>
                            </div>
                            <div className="text-sm font-mono bg-blue-50 px-2 py-1 rounded">
                              {credentials.username}
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">Password:</span>
                            </div>
                            <div className="text-sm font-mono bg-blue-50 px-2 py-1 rounded">
                              {credentials.password}
                            </div>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  )}
                  <a 
                    href={link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white bg-blue-600 hover:bg-blue-500 p-2 rounded-full transform transition-all duration-300 hover:scale-125 hover:rotate-12"
                    style={{ 
                      transform: isHovered ? 'translateZ(40px)' : 'translateZ(0)',
                      boxShadow: isHovered ? '0 10px 20px rgba(0,0,0,0.2)' : 'none',
                      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' 
                    }}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CardContent 
          className="p-4" 
          style={{ 
            transform: isHovered ? 'translateZ(20px)' : 'translateZ(0)',
            transition: 'transform 0.4s ease-out' 
          }}
        >
          <p className="text-gray-600 text-sm mt-2 line-clamp-2 transition-all duration-300 group-hover:text-gray-800">
            {description}
          </p>
          
          {technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span 
                  key={index} 
                  className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full transition-all duration-300 hover:bg-blue-200 hover:scale-110"
                  style={{ 
                    transform: isHovered ? `translateZ(${30 + index * 2}px)` : 'translateZ(0)',
                    transition: `all 0.${4 + index}s cubic-bezier(0.175, 0.885, 0.32, 1.275)`,
                    transitionDelay: `${index * 0.05}s`
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectCard;
