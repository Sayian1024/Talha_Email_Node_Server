import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Database, 
  Shield, 
  Server, 
  Key, 
  Zap, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  FolderOpen,
  Lock,
  Users,
  Clock,
  CheckCircle,
  Terminal,
  FileKey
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
  details: string[];
}

interface TechItem {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface Step {
  number: number;
  title: string;
  description: string;
  technical: string;
}

export default function SQLBackupCaseStudy() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats: Stat[] = [
    { icon: Database, value: '100%', label: 'Automated Backup Transfer' },
    { icon: Shield, value: 'Zero', label: 'Security Incidents' },
    { icon: Clock, value: '24/7', label: 'Secure Access' },
    { icon: Zap, value: '99.9%', label: 'Success Rate' }
  ];

  const features: Feature[] = [
    {
      icon: Key,
      title: 'SSH Key Authentication',
      description: 'Secure passwordless authentication using public-private key pairs for automated transfers.',
      details: [
        'Public key authentication setup',
        'Private key protection',
        'Authorized keys management',
        'Permission hardening'
      ]
    },
    {
      icon: Server,
      title: 'Automated Backup Pipeline',
      description: 'PowerShell automation that detects and transfers daily SQL backups securely.',
      details: [
        'Daily backup detection',
        'SCP secure transfer',
        'Error handling & logging',
        'Automated scheduling'
      ]
    },
    {
      icon: Users,
      title: 'Developer Access Control',
      description: 'Fine-grained permissions allowing secure SFTP access for development teams.',
      details: [
        'Dedicated backup user',
        'NTFS permission controls',
        'SFTP chroot-like restrictions',
        'Audit logging'
      ]
    },
    {
      icon: Lock,
      title: 'Security Hardening',
      description: 'Comprehensive security measures to protect backup infrastructure.',
      details: [
        'SSH configuration hardening',
        'Network port restrictions',
        'Principle of least privilege',
        'Compliance adherence'
      ]
    }
  ];

  const technologies: TechItem[] = [
    {
      name: 'PowerShell',
      description: 'Automation scripting and backup detection logic',
      icon: Terminal
    },
    {
      name: 'OpenSSH Windows',
      description: 'Secure shell service and file transfer protocols',
      icon: Server
    },
    {
      name: 'SCP/SFTP',
      description: 'Secure file transfer protocols over SSH',
      icon: FileKey
    },
    {
      name: 'Windows Server 2019',
      description: 'Production and backup server infrastructure',
      icon: Database
    },
    {
      name: 'NTFS Permissions',
      description: 'File system access control lists',
      icon: Shield
    },
    {
      name: 'WinSCP',
      description: 'Developer SFTP client access',
      icon: FolderOpen
    }
  ];

  const implementationSteps: Step[] = [
    {
      number: 1,
      title: 'SSH Configuration',
      description: 'Set up and secure OpenSSH server on Windows',
      technical: 'Configured sshd_config with PubkeyAuthentication, set proper ACLs on .ssh directory and authorized_keys file'
    },
    {
      number: 2,
      title: 'Key-Based Authentication',
      description: 'Implement secure passwordless authentication',
      technical: 'Generated RSA key pairs, deployed public keys with strict file permissions (icacls commands)'
    },
    {
      number: 3,
      title: 'Backup Automation',
      description: 'Develop PowerShell transfer script',
      technical: 'Script detects latest backup folder, uses SCP with private key, includes error handling and logging'
    },
    {
      number: 4,
      title: 'Access Control',
      description: 'Create secure developer access',
      technical: 'Dedicated backupuser with NTFS permissions, SFTP root restriction, minimal privilege assignment'
    },
    {
      number: 5,
      title: 'Security Hardening',
      description: 'Harden the complete solution',
      technical: 'Disabled unnecessary services, configured firewall, implemented audit logging, regular security updates'
    }
  ];

  const outcomes = [
    {
      title: 'Automated Daily Transfers',
      description: 'Fully automated backup replication without manual intervention',
      icon: CheckCircle
    },
    {
      title: 'Enhanced Security',
      description: 'Eliminated SMB exposure and implemented secure SSH-based transfer',
      icon: Shield
    },
    {
      title: 'Developer Productivity',
      description: 'Secure, controlled access to backups for development teams',
      icon: Users
    },
    {
      title: 'Compliance Ready',
      description: 'Meets data protection and access control requirements',
      icon: Lock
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
                Infrastructure & Security Case Study
              </span>
              <div className="flex items-center text-blue-400">
                <Shield className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Windows Security</span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
              Automated SQL Backup
              <br />
              <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Replication System
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl">
              A secure, automated backup replication solution for distributed SQL environments featuring 
              SSH key-based authentication, PowerShell automation, and controlled developer access — 
              eliminating manual processes and security vulnerabilities.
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
                View Technical Documentation
                <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                <Github className="mr-2 w-5 h-5" />
                PowerShell Scripts
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge & Solution Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-3xl lg:text-4xl font-light mb-6">
                Security & Automation
                <span className="font-semibold block">Challenge</span>
              </h2>
              
              <div className="space-y-6">
                <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <h3 className="text-xl font-semibold text-red-300 mb-3">Initial Challenges</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Windows OpenSSH rejected public key authentication</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>SMB file sharing blocked remotely due to port restrictions</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Required hybrid setup for both automation and human access</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Manual backup processes prone to errors and security risks</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <h2 className="text-3xl lg:text-4xl font-light mb-6">
                Engineered
                <span className="font-semibold block">Solution</span>
              </h2>
              
              <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Implemented Architecture</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>PowerShell automation pipeline for daily backup detection and transfer</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Reconfigured OpenSSH for PubkeyAuthentication with proper ACLs</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Dedicated backupuser account with fine-grained NTFS/SFTP permissions</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Secure SCP transfer eliminating password exposure risks</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Core
              <span className="font-semibold block">Features</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Comprehensive security and automation features ensuring reliable backup operations and controlled access.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-blue-500/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                      <p className="text-slate-300 mb-4 leading-relaxed">{feature.description}</p>
                      
                      <div className="space-y-2">
                        {feature.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center text-slate-400 group-hover:text-slate-300 transition-colors text-sm">
                            <ChevronRight className="w-4 h-4 mr-2 text-blue-400" />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation Steps */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Implementation
              <span className="font-semibold block">Process</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid gap-8 max-w-4xl mx-auto">
            {implementationSteps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col md:flex-row gap-6 items-start p-6 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-blue-500/30 transition-all duration-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 font-bold text-lg">
                  {step.number}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-300 mb-3">{step.description}</p>
                  <div className="p-4 bg-black/20 rounded-lg border border-slate-600">
                    <code className="text-blue-400 text-sm font-mono">{step.technical}</code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Technology
              <span className="font-semibold block">Stack</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon;
              return (
                <div
                  key={index}
                  className={`group p-6 bg-slate-700/30 border border-slate-600 rounded-xl hover:bg-slate-700/50 transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{tech.name}</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{tech.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Project
              <span className="font-semibold block">Outcomes</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {outcomes.map((outcome, index) => {
              const IconComponent = outcome.icon;
              return (
                <div
                  key={index}
                  className={`group p-6 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-blue-500/30 transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{outcome.title}</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{outcome.description}</p>
                </div>
              );
            })}
          </div>

          {/* Key Takeaways */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl">
            <h3 className="text-2xl font-semibold text-blue-300 mb-4 text-center">Key Takeaways</h3>
            <div className="grid md:grid-cols-2 gap-6 text-slate-300">
              <div className="space-y-3">
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Deep understanding of Windows OpenSSH internals and authentication mechanisms</span>
                </p>
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Mastered ACLs and Windows security permissions for service accounts</span>
                </p>
              </div>
              <div className="space-y-3">
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Balanced accessibility and security in remote infrastructure exposure</span>
                </p>
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Implemented enterprise-grade backup automation with security compliance</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Need Secure Infrastructure
              <span className="font-semibold block">Automation?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss how we can implement robust, secure automation solutions for your infrastructure needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Start a Conversation
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                View More Projects
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}