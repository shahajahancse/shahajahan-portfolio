
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Award, Star } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Backend",
      icon: <Award className="h-6 w-6 text-blue-500" />,
      skills: [
        { name: "Laravel", level: "Advanced" },
        { name: "PHP", level: "Advanced" },
        { name: "Python", level: "Intermediate" },
        { name: "CodeIgniter", level: "Advanced" }
      ]
    },
    {
      title: "Frontend",
      icon: <Star className="h-6 w-6 text-blue-500" />,
      skills: [
        { name: "HTML", level: "Expert" },
        { name: "CSS", level: "Advanced" },
        { name: "Bootstrap", level: "Advanced" },
        { name: "JavaScript", level: "Advanced" },
        { name: "jQuery", level: "Advanced" },
        { name: "React", level: "Intermediate" }
      ]
    },
    {
      title: "Database",
      icon: <Award className="h-6 w-6 text-blue-500" />,
      skills: [
        { name: "MySQL", level: "Advanced" },
        { name: "Database Management", level: "Advanced" }
      ]
    },
    {
      title: "Other Tools",
      icon: <Star className="h-6 w-6 text-blue-500" />,
      skills: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "Postman", level: "Advanced" },
        { name: "Responsive Web Design", level: "Advanced" },
        { name: "Debugging", level: "Advanced" }
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex} 
              className="bg-white border-none p-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 preserve-3d overflow-hidden relative"
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d"
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full -mr-16 -mt-16 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-100 rounded-full -ml-12 -mb-12 opacity-20"></div>
              
              <div className="flex items-center mb-6 relative">
                <div className="mr-3 transform transition-all duration-300 hover:rotate-12">
                  {category.icon}
                </div>
                <h4 className="text-xl font-semibold text-blue-600 transform translate-z-10">{category.title}</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="group transform transition-all duration-500 hover:scale-105 cursor-default relative"
                  >
                    <div className="p-3 bg-gradient-to-r from-white to-blue-50 rounded-lg group-hover:shadow-md border border-transparent group-hover:border-blue-100 group-hover:from-blue-50 group-hover:to-white">
                      <p className="font-medium text-lg group-hover:text-blue-600 transition-colors">{skill.name}</p>
                      <Badge variant="outline" className="mt-1 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        {skill.level}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 perspective-1000 preserve-3d">
          <h4 className="text-xl font-semibold mb-8 text-center flex items-center justify-center">
            <span className="mr-2">Technology Stack</span>
            <Star className="h-5 w-5 text-blue-500" />
          </h4>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Laravel", "CodeIgniter", "PHP", "Python", "CSS", "Bootstrap", "HTML", "React", "Git", 
             "GitHub", "Database Management", "MySQL", "Responsive Web", "JavaScript", "jQuery", "Postman"].map((tech, index) => (
              <div 
                key={index}
                className="px-5 py-3 bg-gradient-to-r from-white to-blue-50 rounded-xl shadow-sm hover:shadow-md hover:from-blue-50 hover:to-white hover:text-blue-600 transition-all duration-300 cursor-default transform hover:scale-110 preserve-3d backface-hidden"
                style={{
                  transformStyle: "preserve-3d",
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                }}
              >
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
