import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: "Full Stack Engineer",
      company: "Synctecho Soft",
      period: "Oct 2023 – Present",
      location: "Remote",
      type: "Full-time",
      achievements: [
        "Led ERP, HRMS, and SaaS product development for 150+ clients",
        "Collaborated with stakeholders to gather requirements and plan sprint cycles",
        "Delivered Distributor App, School App, ERP dashboards, and analytics systems",
        "Improved system performance by 40% through optimization techniques"
      ]
    },
    {
      title: "Software Engineer",
      company: "Upwork",
      period: "Jan 2024 – Present",
      location: "Remote",
      type: "Part-time",
      achievements: [
        "Developed Flutter mobile apps for diverse client requirements",
        "Built Shopify e-commerce stores with custom integrations",
        "Created business websites with modern frameworks",
        "Focused on scalable, maintainable solutions tailored to client needs"
      ]
    },
    {
      title: "Software Project Manager",
      company: "Alpha Clinical Development Ltd.",
      period: "Feb 2022 – Sep 2022",
      location: "Lahore, Pakistan",
      type: "Full-time",
      achievements: [
        "Managed full project lifecycle including requirements, planning, and execution",
        "Coordinated scrum meetings and sprint retrospectives",
        "Created UML diagrams and technical documentation",
        "Managed risks and ensured on-time delivery of projects"
      ]
    },
    {
      title: "Mobile Application Developer",
      company: "Connect Solutions",
      period: "Jun 2021 – Aug 2021",
      location: "Lahore, Pakistan",
      type: "Internship",
      achievements: [
        "Developed Flutter mobile app integrated with Firebase and SQL Server",
        "Implemented user authentication and real-time data synchronization",
        "Supported deployment on Android & iOS platforms",
        "Collaborated with senior developers on best practices"
      ]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl top-1/2 -right-48 animate-pulse delay-1000"></div>
        <div className="absolute w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl bottom-32 left-1/3 animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Career Journey</span>
            <h2 className="text-4xl lg:text-5xl font-light mt-4 mb-6">
              Professional
              <span className="font-semibold block">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-cyan-500/50"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (index % 2 === 0 ? '-translate-x-10' : 'translate-x-10')}`}
                  style={{ transitionDelay: `${index * 200}ms`, transition: 'all 1s' }}
                >
                  <div className={`lg:grid lg:grid-cols-2 lg:gap-12 ${index % 2 === 0 ? '' : 'lg:text-right'}`}>
                    <div className={index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:col-start-2'}>
                      <div className="group bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-slate-700 hover:border-blue-500/50">
                        <div className="flex items-start justify-between mb-4">
                          <div className={index % 2 === 0 ? '' : 'lg:text-right'}>
                            <h3 className="text-2xl font-semibold text-white mb-2">{exp.title}</h3>
                            <div className="flex items-center gap-2 text-blue-400 font-medium mb-2">
                              <Briefcase className="w-4 h-4" />
                              <span>{exp.company}</span>
                            </div>
                          </div>
                        </div>

                        <div className={`flex flex-wrap gap-4 mb-4 text-sm text-slate-300 ${index % 2 === 0 ? '' : 'lg:justify-end'}`}>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium border border-blue-500/30">
                            {exp.type}
                          </span>
                        </div>

                        <ul className={`space-y-2 ${index % 2 === 0 ? '' : 'lg:text-right'}`}>
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-300">
                              <span className="text-blue-400 mt-1.5 flex-shrink-0">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900 shadow-lg"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}