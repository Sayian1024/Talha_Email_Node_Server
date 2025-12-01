import { useEffect, useRef, useState } from 'react';
import { Smartphone, Globe, Server, Database, GitBranch, Layers } from 'lucide-react';

export default function TechStack() {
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

  const techCategories = [
    {
      icon: Smartphone,
      title: "Frontend & Mobile",
      color: "blue",
      skills: ["Flutter (Android & iOS)", "React (TypeScript + Tailwind)", "Responsive Design", "State Management", "Getx Management"]
    },
    {
      icon: Server,
      title: "Backend & APIs",
      color: "cyan",
      skills: ["Node.js", "ASP.NET Core", "Django", "FastAPI", "REST APIs", "Authentication", "Jwt Token"]
    },
    {
      icon: Database,
      title: "Database & Tools",
      color: "emerald",
      skills: ["SQL Server", "MySQL"]
    },
    {
      icon: GitBranch,
      title: "DevOps & Version Control",
      color: "amber",
      skills: ["Git & GitHub", "CI/CD Pipelines", "Docker", "Deployment Automation", "IIS", "Nginx", "Application Optimaization"]
    },
    {
      icon: Layers,
      title: "Architecture & Design",
      color: "orange",
      skills: ["Microservices", "System Design", "UML Diagrams", "API Design Patterns"]
    },
    {
      icon: Globe,
      title: "Project Management",
      color: "rose",
      skills: ["Scrum & Agile", "Sprint Planning", "Gantt Charts", "OKRs", "Risk Management"]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; iconBg: string; hover: string }> = {
      blue: { 
        bg: 'bg-blue-500/10', 
        border: 'border-blue-500/30', 
        text: 'text-blue-400', 
        iconBg: 'bg-blue-500/20',
        hover: 'hover:bg-blue-500/20' 
      },
      cyan: { 
        bg: 'bg-cyan-500/10', 
        border: 'border-cyan-500/30', 
        text: 'text-cyan-400', 
        iconBg: 'bg-cyan-500/20',
        hover: 'hover:bg-cyan-500/20' 
      },
      emerald: { 
        bg: 'bg-emerald-500/10', 
        border: 'border-emerald-500/30', 
        text: 'text-emerald-400', 
        iconBg: 'bg-emerald-500/20',
        hover: 'hover:bg-emerald-500/20' 
      },
      amber: { 
        bg: 'bg-amber-500/10', 
        border: 'border-amber-500/30', 
        text: 'text-amber-400', 
        iconBg: 'bg-amber-500/20',
        hover: 'hover:bg-amber-500/20' 
      },
      orange: { 
        bg: 'bg-orange-500/10', 
        border: 'border-orange-500/30', 
        text: 'text-orange-400', 
        iconBg: 'bg-orange-500/20',
        hover: 'hover:bg-orange-500/20' 
      },
      rose: { 
        bg: 'bg-rose-500/10', 
        border: 'border-rose-500/30', 
        text: 'text-rose-400', 
        iconBg: 'bg-rose-500/20',
        hover: 'hover:bg-rose-500/20' 
      }
    };
    return colors[color];
  };

  return (
    <section id="tech-stack" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl bottom-1/4 -right-48 animate-pulse delay-1000"></div>
        <div className="absolute w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl top-1/2 left-1/4 animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Tech Stack</span>
            <h2 className="text-4xl lg:text-5xl font-light mt-4 mb-6">
              Tools & Technologies
              <span className="font-semibold block">I Work With</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((category, index) => {
              const colors = getColorClasses(category.color);
              return (
                <div
                  key={index}
                  className={`group p-8 bg-slate-800/50 backdrop-blur-sm border ${colors.border} rounded-xl ${colors.hover} transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`inline-flex p-3 ${colors.iconBg} rounded-lg group-hover:bg-white/10 transition-colors mb-4`}>
                    <category.icon className={`w-8 h-8 ${colors.text} group-hover:text-white transition-colors`} />
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-white transition-colors mb-4">
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className={`px-3 py-1 ${colors.bg} ${colors.text} text-xs font-medium rounded-full border ${colors.border} group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30 transition-colors`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}