import { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Users, Zap, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ERPCaseStudy() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: Users, value: '150+', label: 'Clients Using' },
    { icon: Calendar, value: '2 Years', label: 'Development' },
    { icon: Zap, value: '99.9%', label: 'Uptime' }
  ];

  const features = [
    {
      title: 'Accounts & Finance',
      description: 'Complete accounting system with ledger management, invoicing, and financial reporting.',
      modules: ['General Ledger', 'Accounts Payable', 'Accounts Receivable', 'Financial Reports']
    },
    {
      title: 'Human Resources',
      description: 'Comprehensive HR management from recruitment to retirement.',
      modules: ['Employee Database', 'Payroll System', 'Attendance Tracking', 'Performance Reviews']
    },
    {
      title: 'Inventory Management',
      description: 'Real-time inventory tracking and supply chain management.',
      modules: ['Stock Management', 'Purchase Orders', 'Vendor Management', 'Barcode Integration']
    },
    {
      title: 'User Rights & Security',
      description: 'Granular access control and role-based permissions.',
      modules: ['Role Management', 'Permission Groups', 'Audit Logs', 'Data Encryption']
    }
  ];

  const techStack = {
    frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
    backend: ['Node.js', 'Express', 'ASP.NET Core', 'REST APIs'],
    database: ['SQL Server', 'PostgreSQL', 'Redis', 'Elasticsearch'],
    devops: ['Docker', 'AWS', 'CI/CD', 'Nginx']
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center text-slate-300 hover:text-white transition-colors font-medium group"
            >
              <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </button>
            
            <a href="#" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
              Talha<span className="text-blue-400">Saeed</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-1/2 -right-48 animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm font-medium">
                Case Study
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
              Enterprise
              <br />
              <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                ERP Solution
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl">
              A comprehensive Enterprise Resource Planning system serving 150+ clients with modules for 
              Accounts, HR, Payroll, Inventory, and User Rights management. Built to streamline business 
              operations and provide real-time insights.
            </p>

            <div className="flex flex-wrap gap-6 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <stat.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105">
                View Live Demo
                <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                <Github className="mr-2 w-5 h-5" />
                Source Code
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-3xl lg:text-4xl font-light mb-6">
                Project
                <span className="font-semibold block">Overview</span>
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                The Enterprise ERP Solution was designed to address the growing needs of businesses 
                requiring integrated management systems. Before this solution, clients used multiple 
                disconnected tools leading to data silos and inefficiencies.
              </p>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                The system consolidates all business operations into a single platform, providing 
                real-time data synchronization, automated workflows, and comprehensive reporting 
                capabilities.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">80%</div>
                  <div className="text-sm text-slate-400">Reduction in Manual Work</div>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-cyan-400">60%</div>
                  <div className="text-sm text-slate-400">Faster Reporting</div>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4">Challenge & Solution</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-blue-100 mb-2">Before ERP</h4>
                    <p className="text-blue-50 text-sm">
                      Disconnected systems, manual data entry, inconsistent reporting, and limited scalability.
                    </p>
                  </div>
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-cyan-100 mb-2">After ERP</h4>
                    <p className="text-cyan-50 text-sm">
                      Unified platform, automated workflows, real-time analytics, and enterprise-grade scalability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Core
              <span className="font-semibold block">Modules</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-slate-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <h3 className="text-2xl font-semibold mb-4 text-white">{feature.title}</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">{feature.description}</p>
                
                <div className="space-y-2">
                  {feature.modules.map((module, modIndex) => (
                    <div key={modIndex} className="flex items-center text-slate-400 group-hover:text-slate-300 transition-colors">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-400" />
                      {module}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Technology
              <span className="font-semibold block">Stack</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(techStack).map(([category, technologies], index) => (
              <div
                key={category}
                className={`group p-6 bg-slate-700/30 border border-slate-600 rounded-xl hover:bg-slate-700/50 transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h3 className="text-lg font-semibold text-white mb-4 capitalize">{category}</h3>
                <div className="space-y-2">
                  {technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="px-3 py-2 bg-slate-600/50 text-slate-300 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:text-blue-300 transition-all duration-300"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Ready to Build
              <span className="font-semibold block">Something Amazing?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss how we can transform your business with custom software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Start a Project
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                View More Work
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}