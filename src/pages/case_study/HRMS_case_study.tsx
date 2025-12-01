import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Zap, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  Building,
  User,
  Shield,
  Link,
  Workflow,
  Clock,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Stat {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  modules: string[];
  status: 'completed' | 'development';
}

interface ModuleSection {
  title: string;
  description: string;
  pages: string[];
  status: 'completed' | 'development';
}

interface Integration {
  name: string;
  description: string;
  status: 'completed' | 'planned';
}

export default function HRMSERPCaseStudy() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats: Stat[] = [
    { icon: Users, value: 'In Development', label: 'Current Status' },
    { icon: Calendar, value: '8+', label: 'Define Sections Completed' },
    { icon: Zap, value: '30+', label: 'Transaction Pages in Progress' }
  ];

  const defineSection: ModuleSection = {
    title: 'Define Section',
    description: 'Core configuration and setup modules for HRMS system foundation',
    status: 'completed',
    pages: [
      'Company Setup',
      'Person Management',
      'Designation Setup',
      'Department Structure',
      'Employee Categories',
      'Shift Management',
      'Holiday Calendar',
      'Organization Hierarchy'
    ]
  };

  const transactionSection: ModuleSection = {
    title: 'Transaction Section',
    description: 'Operational modules for daily HR activities and employee lifecycle management',
    status: 'development',
    pages: [
      'Employee Onboarding',
      'Attendance Tracking',
      'Leave Management',
      'Payroll Processing',
      'Performance Reviews',
      'Training & Development',
      'Employee Transfers',
      'Exit Management',
      'Document Management',
      'Task Assignment'
    ]
  };

  const features: Feature[] = [
    {
      icon: Building,
      title: 'Organization Structure',
      description: 'Complete organizational hierarchy with departments, designations, and reporting structure.',
      modules: ['Company Setup', 'Department Mgmt', 'Designation Setup', 'Organization Chart'],
      status: 'completed'
    },
    {
      icon: User,
      title: 'Employee Management',
      description: 'Comprehensive employee database with personal and professional information management.',
      modules: ['Employee Profiles', 'Personal Details', 'Professional History', 'Document Storage'],
      status: 'completed'
    },
    {
      icon: Clock,
      title: 'Attendance & Leave',
      description: 'Real-time attendance tracking and comprehensive leave management system.',
      modules: ['Shift Management', 'Attendance Logs', 'Leave Applications', 'Holiday Calendar'],
      status: 'development'
    },
    {
      icon: FileText,
      title: 'Payroll Processing',
      description: 'Automated payroll calculation with tax compliance and salary structure management.',
      modules: ['Salary Components', 'Payroll Runs', 'Tax Calculations', 'Payslip Generation'],
      status: 'development'
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Streamlined approval workflows for HR processes and employee requests.',
      modules: ['Approval Chains', 'Notification System', 'Task Automation', 'Process Tracking'],
      status: 'development'
    },
    {
      icon: Shield,
      title: 'Compliance & Security',
      description: 'Role-based access control and compliance with labor regulations and data protection.',
      modules: ['User Rights Mgmt', 'Audit Trails', 'Data Encryption', 'Compliance Reports'],
      status: 'completed'
    }
  ];

  const integrations: Integration[] = [
    {
      name: 'Accounts Integration',
      description: 'Seamless integration with financial modules for payroll and expense management',
      status: 'completed'
    },
    {
      name: 'Inventory Management',
      description: 'Connect with inventory for asset allocation and equipment management',
      status: 'planned'
    },
    {
      name: 'User Rights System',
      description: 'Unified access control across all enterprise modules',
      status: 'completed'
    },
    {
      name: 'Mobile Application',
      description: 'Employee self-service portal and manager approvals on mobile',
      status: 'planned'
    }
  ];

  const techStack = {
    frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
    backend: ['Node.js', 'Express.js', 'MS SQL Server', 'REST APIs'],
    security: ['JWT Authentication', 'Role-based Access', 'Data Encryption', 'Audit Logs'],
    development: ['Agile Methodology', 'CI/CD Pipeline', 'Unit Testing', 'API Documentation']
  };

  const developmentPhases = [
    {
      phase: 'Phase 1',
      title: 'Foundation & Define Modules',
      status: 'completed',
      items: ['Organization Structure', 'Employee Database', 'User Management', 'Basic Setup']
    },
    {
      phase: 'Phase 2',
      title: 'Core HR Transactions',
      status: 'development',
      items: ['Attendance System', 'Leave Management', 'Payroll Processing', 'Document Mgmt']
    },
    {
      phase: 'Phase 3',
      title: 'Advanced Features',
      status: 'planned',
      items: ['Performance Mgmt', 'Training Modules', 'Analytics Dashboard', 'Mobile App']
    },
    {
      phase: 'Phase 4',
      title: 'Integration & Optimization',
      status: 'planned',
      items: ['Full ERP Integration', 'AI Features', 'Advanced Reporting', 'System Optimization']
    }
  ];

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
            <div className="inline-flex items-center mb-6 space-x-3">
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm font-medium">
                Case Study - In Development
              </span>
              <div className="flex items-center text-blue-400">
                <Building className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">HRMS ERP Solution</span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
              Enterprise
              <br />
              <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                HRMS ERP Solution
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl">
              A comprehensive Human Resource Management System integrated with enterprise resource planning. 
              Currently in active development with core define modules completed and transaction modules underway. 
              Built to streamline HR processes across the entire employee lifecycle.
            </p>

            <div className="flex flex-wrap gap-6 mb-12">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-slate-400">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105">
                View Development Progress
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

      {/* Development Status Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Project
              <span className="font-semibold block">Development Status</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Following agile methodology with clear milestones and continuous delivery approach.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {developmentPhases.map((phase, index) => (
              <div
                key={index}
                className={`group p-6 bg-slate-800/50 border rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                  phase.status === 'completed' 
                    ? 'border-green-500/30 hover:border-green-500/50' 
                    : phase.status === 'development'
                    ? 'border-blue-500/30 hover:border-blue-500/50'
                    : 'border-slate-600 hover:border-slate-500'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                  phase.status === 'completed' 
                    ? 'bg-green-500/20 text-green-400' 
                    : phase.status === 'development'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-slate-600/50 text-slate-400'
                }`}>
                  {phase.status === 'completed' ? '✓ Completed' : phase.status === 'development' ? '🔄 In Progress' : '📋 Planned'}
                </div>
                
                <div className="text-sm font-semibold text-blue-400 mb-2">{phase.phase}</div>
                <h3 className="text-lg font-semibold text-white mb-4">{phase.title}</h3>
                
                <div className="space-y-2">
                  {phase.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center text-slate-400 text-sm">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Define Section */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="bg-slate-800/50 border border-green-500/30 rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-white">{defineSection.title}</h3>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                    Completed
                  </span>
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">{defineSection.description}</p>
                
                <div className="space-y-3">
                  {defineSection.pages.map((page, index) => (
                    <div key={index} className="flex items-center p-3 bg-slate-700/30 rounded-lg border border-green-500/10">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      <span className="text-slate-300 text-sm">{page}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Transaction Section */}
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-slate-800/50 border border-blue-500/30 rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-white">{transactionSection.title}</h3>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                    In Development
                  </span>
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">{transactionSection.description}</p>
                
                <div className="space-y-3">
                  {transactionSection.pages.map((page, index) => (
                    <div key={index} className="flex items-center p-3 bg-slate-700/30 rounded-lg border border-blue-500/10">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
                      <span className="text-slate-300 text-sm">{page}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Core
              <span className="font-semibold block">Features</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className={`group bg-slate-800/50 backdrop-blur-sm border rounded-xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                    feature.status === 'completed' 
                      ? 'border-green-500/30 hover:border-green-500/50' 
                      : 'border-blue-500/30 hover:border-blue-500/50'
                  } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${
                      feature.status === 'completed' ? 'bg-green-500/20' : 'bg-blue-500/20'
                    }`}>
                      <IconComponent className={`w-6 h-6 ${
                        feature.status === 'completed' ? 'text-green-400' : 'text-blue-400'
                      }`} />
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      feature.status === 'completed' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {feature.status === 'completed' ? 'Live' : 'In Dev'}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-slate-300 mb-4 leading-relaxed text-sm">{feature.description}</p>
                  
                  <div className="space-y-2">
                    {feature.modules.map((module, modIndex) => (
                      <div key={modIndex} className="flex items-center text-slate-400 text-sm">
                        <ChevronRight className="w-4 h-4 mr-2 text-blue-400" />
                        {module}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Enterprise
              <span className="font-semibold block">Integrations</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Seamlessly connected with existing ERP modules for unified business operations.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className={`group p-6 bg-slate-800/50 border rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                  integration.status === 'completed' 
                    ? 'border-green-500/30 hover:border-green-500/50' 
                    : 'border-blue-500/30 hover:border-blue-500/50'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg mr-3 ${
                      integration.status === 'completed' ? 'bg-green-500/20' : 'bg-blue-500/20'
                    }`}>
                      <Link className={`w-5 h-5 ${
                        integration.status === 'completed' ? 'text-green-400' : 'text-blue-400'
                      }`} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{integration.name}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    integration.status === 'completed' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {integration.status === 'completed' ? 'Connected' : 'Planned'}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{integration.description}</p>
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
              Interested in
              <span className="font-semibold block">HRMS Solutions?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss how our HRMS ERP solution can transform your human resource management and integrate with your existing systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Get Project Updates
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