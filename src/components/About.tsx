import { useEffect, useRef, useState } from 'react';
import { Code2, Lightbulb, Users, TrendingUp } from 'lucide-react';
import ProfileImage from '../assets/images/image.jpg'

export default function About() {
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

  const highlights = [
  {
    icon: Code2,
    title: "Dashboards",
    description: "Developed interactive ERP dashboards integrating Accounts, HR, Inventory, Payroll, and User Access modules for real-time insights and control."
  },
  {
    icon: Users,
    title: "ERP Solution",
    description: "Architected and delivered a full-stack ERP (Web + Mobile) system featuring interconnected module to eachother."
  },
  {
    icon: TrendingUp,
    title: "SaaS Development",
    description: "Developed distribution apps, analytics dashboards, and real-time communication apps with Flutter and React."
  },
  {
    icon: Lightbulb,
    title: "Project Management",
    description: "Skilled in technical project management—sprint planning, requirement gathering, stakeholder communication, and risk management."
  }
];

  return (
    <section id="about" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-80 h-80 bg-blue-500/5 rounded-full blur-3xl -bottom-32 -left-32 animate-pulse"></div>
        <div className="absolute w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl top-1/3 -right-32 animate-pulse delay-1500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">About Me</span>
            <h2 className="text-4xl lg:text-5xl font-light mt-4 mb-6">
              Building Solutions That
              <span className="font-semibold block">Solve Business Problems</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                With <span className="font-semibold text-white">3+ years of hands-on experience</span>, I've led the end-to-end development of ERP, HRMS, and SaaS systems for <span className="font-semibold text-white">150+ clients</span> across industries.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My expertise spans both <span className="font-semibold text-white">engineering and project management</span>, enabling me to deliver software that's not only functional but also aligned with business goals.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Beyond coding, I'm passionate about simplifying processes, mentoring teams, and creating systems that make life easier for both users and businesses.
              </p>
            </div>

            <div className="relative">
  <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl overflow-hidden border border-slate-700">
    {/* Your Image */}
    <img 
      src={ProfileImage}
      alt="Your Name - Full Stack Engineer"
      className="w-full h-full object-cover"
    />
  
  </div>
</div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`group p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/30 transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <item.icon className="w-10 h-10 text-blue-400 group-hover:text-white transition-colors mb-4" />
                <h3 className="text-lg font-semibold text-white group-hover:text-white transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}