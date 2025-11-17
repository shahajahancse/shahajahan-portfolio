
import { Award, BookOpen, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Diploma in Computer Science and Technology",
      institution: "Rangpur Ideal Institute of Technology",
      period: "2021 - 2023",
      location: "Rangpur, Bangladesh"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sharifabad High School and College",
      period: "2016 - 2018",
      location: "Kishoreganj, Nilphamari, Bangladesh"
    }
  ];
  
  const certifications = [
    {
      name: "Web Application Development with Laravel",
      issuer: "European IT Solutions Institute",
      date: "2022"
    }
  ];
  
  const trainingCourses = [
    {
      name: "Web Application Development With Laravel",
      provider: "European IT Solutions Institute",
      date: "2022"
    }
  ];

  return (
    <section id="education" className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="section-title">Education & Certifications</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <BookOpen size={20} />
              </div>
              <h4 className="text-xl font-semibold">Education</h4>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-5 transition-transform hover:-translate-y-1">
                  <h5 className="font-semibold text-lg">{edu.degree}</h5>
                  <p className="text-blue-600">{edu.institution}</p>
                  
                  <div className="flex items-center gap-6 mt-3 text-gray-600 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{edu.period}</span>
                    </div>
                    <div>{edu.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Award size={20} />
              </div>
              <h4 className="text-xl font-semibold">Certifications & Training</h4>
            </div>
            
            <div className="space-y-5">
              <h5 className="font-medium mb-3">Certifications</h5>
              
              {certifications.map((cert, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 transition-transform hover:-translate-y-1">
                  <h6 className="font-semibold">{cert.name}</h6>
                  <p className="text-blue-600 text-sm">{cert.issuer}</p>
                  <div className="flex items-center gap-1 mt-2 text-gray-600 text-sm">
                    <Calendar size={14} />
                    <span>{cert.date}</span>
                  </div>
                </div>
              ))}
              
              <h5 className="font-medium mb-3 mt-6">Training & Courses</h5>
              
              {trainingCourses.map((course, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 transition-transform hover:-translate-y-1">
                  <h6 className="font-semibold">{course.name}</h6>
                  <p className="text-blue-600 text-sm">{course.provider}</p>
                  <div className="flex items-center gap-1 mt-2 text-gray-600 text-sm">
                    <Calendar size={14} />
                    <span>{course.date}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <h5 className="font-medium mb-3">Languages</h5>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <h6 className="font-semibold">Bangla</h6>
                  <p className="text-gray-600 text-sm">Native</p>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <h6 className="font-semibold">English</h6>
                  <p className="text-gray-600 text-sm">Advanced</p>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <h6 className="font-semibold">Hindi</h6>
                  <p className="text-gray-600 text-sm">Beginner</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h5 className="font-medium mb-3">Interests</h5>
              
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Open-source software development</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Competitive programming</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Machine learning and AI basics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
