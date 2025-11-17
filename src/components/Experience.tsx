
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      position: "Software Engineer",
      company: "Mysoftheaven (BD) Ltd.",
      period: "April 2023 - Present",
      location: "Dhaka, Bangladesh",
      description: "A leading software development company based in Dhaka, Bangladesh",
      achievements: [
        "Increased efficiency by 20% through collaboration with cross-functional teams on custom web solutions.",
        "Developed scalable applications with 1000+ active users using Laravel and PHP.",
        "Improved software performance by 30% through rigorous testing and debugging processes.",
        "Maintained code quality for 50 projects using Git version control and peer reviews.",
        "Reduced system downtime by 30% through optimized database queries and efficient code deployment."
      ]
    },
    {
      position: "Intern Software Developer",
      company: "Mysoftheaven (BD) Ltd.",
      period: "January 2023 - April 2023",
      location: "Dhaka, Bangladesh",
      description: "A leading software development company based in Dhaka, Bangladesh",
      achievements: [
        "Gained foundational experience in designing and deploying web applications.",
        "Assisted in debugging existing systems and improving overall system performance.",
        "Enhanced user experience by reducing front-end errors by 30% through effective utilization of React."
      ]
    }
  ];

  return (
    <section id="experience" className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Work Experience</h2>
        
        <div className="relative mt-12">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-1 bg-blue-200 hidden md:block"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className={`mb-12 md:mb-0 relative md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:left-0' : 'md:pl-12 md:left-1/2'}`}>
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute w-6 h-6 bg-blue-600 rounded-full top-5 transform -translate-y-1/2 
                              items-center justify-center z-10 shadow-lg
                              left-[-12px] md:left-auto
                              md:right-[-12px] md:left-[-12px]
                              ">
                <Briefcase size={14} className="text-white" />
              </div>
              
              <div className="md:hidden flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <Briefcase size={20} className="text-white" />
                </div>
                <div>
                  <h5 className="font-semibold text-lg">{exp.position}</h5>
                  <p className="text-blue-600">{exp.company}</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 transition-transform hover:-translate-y-1 hover:shadow-lg">
                <div className="hidden md:block">
                  <h4 className="text-xl font-semibold">{exp.position}</h4>
                  <h5 className="text-blue-600 mb-2">{exp.company}</h5>
                </div>
                
                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <span className="mr-4">{exp.period}</span>
                  <span>{exp.location}</span>
                </div>
                
                <p className="text-gray-700 mb-4">{exp.description}</p>
                
                <div>
                  <h6 className="font-semibold mb-2">Key Achievements:</h6>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
