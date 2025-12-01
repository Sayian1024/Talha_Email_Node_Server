import { ChevronRight, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import resume from '../assets/pdf/Project Managment Resume Updated.pdf';

export default function Hero() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDownloadCV = () => {
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = resume;
    
    // Extract the filename from the path or use a custom name
    const fileName = resume.split('/').pop() || 'resume.pdf';
    link.download = fileName; // This forces download
    link.target = '_blank'; // Open in new tab as fallback
    
    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Optional: Track download event
    console.log('CV downloaded:', fileName);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-1/2 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm font-medium">
                Full Stack Engineer
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
              What's your next
              <br />
              <span className="font-semibold">brilliant move?</span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              I don't just build software—I build solutions that solve business problems.
              With 2+ years of experience delivering ERP, Complain, Analytic Dashboard and SaaS systems for 12+ clients. 
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Let's Talk
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button 
                onClick={handleDownloadCV}
                className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <Download className="mr-2 w-5 h-5" />
                Download CV
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl font-bold text-blue-400">12+</div>
                <div className="text-sm text-slate-400 mt-1">Clients Served</div>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="text-4xl font-bold text-cyan-400">2+</div>
                <div className="text-sm text-slate-400 mt-1">Years Experience</div>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="text-4xl font-bold text-emerald-400">100%</div>
                <div className="text-sm text-slate-400 mt-1">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="grid gap-4">
              <div className="group relative bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                <div className="relative z-10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">Featured Project</span>
                  <h3 className="text-2xl font-semibold mt-3 mb-2">
                    Mobile Distribution Solution
                  </h3>
                  <p className="text-blue-50 text-sm leading-relaxed">
                    End-to-end ERP system with modules for Accounts, HR, Payroll, Inventory, and User Rights for 150+ clients.
                  </p>
                  <div className="mt-4 inline-flex items-center text-sm font-semibold group-hover:translate-x-2 transition-transform">
                    <Link 
                      to="/case-study/distribution-app-solution"
                      className="mt-4 inline-flex items-center text-sm font-semibold group-hover:translate-x-2 transition-transform"
                    >
                      View Case Study
                      <ChevronRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-slate-600">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Mobile App</span>
                  <h4 className="text-lg font-semibold mt-3 mb-2">HRMS Solution</h4>
                  <p className="text-slate-400 text-sm">Complete HR management with mobile & web platforms</p>
                  
                  <Link to="/case-study/hrms_solution">
                    <div className="mt-4 inline-flex items-center text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                      Learn More
                      <ChevronRight className="ml-1 w-3 h-3" />
                    </div>
                  </Link>
                </div>

                <div className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-slate-600">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Dashboard</span>
                  <h4 className="text-lg font-semibold mt-3 mb-2">Analytics Platform</h4>
                  <p className="text-slate-400 text-sm">Real-time KPIs and performance metrics visualization</p>
                  
                  <Link to="/case-study/dashboard_solution">
                    <div className="mt-4 inline-flex items-center text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                      Explore
                      <ChevronRight className="ml-1 w-3 h-3" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}