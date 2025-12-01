import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Bell, 
  Zap, 
  Server, 
  Users, 
  Clock, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  MessageSquare,
  Cloud,
  Database,
  Shield,
  CheckCircle,
  Activity,
  Lock,
  Smartphone,
  LucideDatabase
  
  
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

export default function NotificationSystemCaseStudy() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats: Stat[] = [
    { icon: Zap, value: '<500ms', label: 'Delivery Latency' },
    { icon: Users, value: '3K+', label: 'Active Users' },
    { icon: Bell, value: '99.9%', label: 'Uptime SLA' },
    { icon: Clock, value: '24/7', label: 'Real-time Sync' }
  ];

  const features: Feature[] = [
    {
      icon: MessageSquare,
      title: 'SignalR Real-time Communication',
      description: 'Bidirectional real-time communication between ERP and mobile apps with automatic reconnection.',
      details: [
        'ASP.NET Core SignalR Hub implementation',
        'Automatic reconnection & heartbeat',
        'Room-based user grouping',
        'Connection state management'
      ]
    },
    {
      icon: Cloud,
      title: 'Firebase Cloud Messaging',
      description: 'Reliable push notification delivery through Firebase with device token management.',
      details: [
        'FCM token registration & storage',
        'Targeted notification delivery',
        'Notification priority handling',
        'Delivery status tracking'
      ]
    },
    {
      icon: Database,
      title: 'ERP Integrated Workflow',
      description: 'Seamless integration with ERP system for business event-driven notifications.',
      details: [
        'SQL Server for data persistence',
        'ERP event trigger system',
        'Site-specific notification routing',
        'Notification history & audit'
      ]
    },
    {
      icon: Shield,
      title: 'JWT Authentication',
      description: 'Secure authentication and authorization with token-based security.',
      details: [
        'JWT token validation',
        'User session management',
        'Role-based access control',
        'Secure API endpoints'
      ]
    }
  ];

  const technologies: TechItem[] = [
    {
      name: 'ASP.NET Core',
      description: 'Backend API and SignalR hub for real-time communication',
      icon: Server
    },
    {
      name: 'Flutter',
      description: 'Cross-platform mobile application framework',
      icon: Smartphone
    },
    {
      name: 'Firebase FCM',
      description: 'Cloud messaging service for push notifications',
      icon: Cloud
    },
    {
      name: 'SignalR',
      description: 'Real-time web functionality for bidirectional communication',
      icon: Activity
    },
    {
      name: 'SQL Server',
      description: 'Database for user data and notification history',
      icon: Database
    },
    {
      name: 'JWT',
      description: 'JSON Web Tokens for secure authentication',
      icon: Lock
    }
  ];

  const implementationSteps: Step[] = [
    {
      number: 1,
      title: 'ERP Integration Layer',
      description: 'Build API endpoints to receive notifications from ERP system',
      technical: 'Created REST APIs in ASP.NET Core to handle ERP events and notification triggers'
    },
    {
      number: 2,
      title: 'SignalR Hub Setup',
      description: 'Implement real-time communication hub for instant messaging',
      technical: 'Configured SignalR hub with connection management, groups, and message broadcasting'
    },
    {
      number: 3,
      title: 'Mobile App Development',
      description: 'Build Flutter app with FCM integration and token management',
      technical: 'Implemented FCM token registration, SignalR client, and notification handling in Flutter'
    },
    {
      number: 4,
      title: 'Notification Pipeline',
      description: 'Create end-to-end notification delivery system',
      technical: 'ERP → ASP.NET API → SignalR → FCM → Mobile App with delivery tracking'
    },
    {
      number: 5,
      title: 'IIS Deployment & Security',
      description: 'Deploy to IIS with security hardening and monitoring',
      technical: 'IIS configuration, SSL setup, JWT validation, and performance monitoring'
    }
  ];

  const outcomes = [
    {
      title: 'Real-time Alerts',
      description: 'Instant business notifications from ERP to mobile devices',
      icon: Zap
    },
    {
      title: 'Cross-Platform',
      description: 'Unified experience across iOS and Android with Flutter',
      icon: Smartphone
    },
    {
      title: 'ERP Integration',
      description: 'Seamless integration with existing business systems',
      icon: Database
    },
    {
      title: 'Reliable Delivery',
      description: '99.9% successful notification delivery rate',
      icon: CheckCircle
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
                Enterprise Mobile Notification System
              </span>
              <div className="flex items-center text-blue-400">
                <Bell className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">ASP.NET Core & Flutter</span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
              ERP Integrated
              <br />
              <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Notification System
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl">
              A real-time notification platform serving 3,000+ active users with seamless ERP integration. 
              Built with ASP.NET Core SignalR, Flutter mobile apps, and Firebase Cloud Messaging for 
              reliable business alert delivery across multiple sites.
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
                View System Architecture
                <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                <Github className="mr-2 w-5 h-5" />
                Code Samples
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
                Business Communication
                <span className="font-semibold block">Challenge</span>
              </h2>
              
              <div className="space-y-6">
                <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <h3 className="text-xl font-semibold text-red-300 mb-3">Initial Business Challenges</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Delayed business alerts from ERP system affecting decision making</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>No real-time mobile notifications for critical business events</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Manual notification processes causing delays and errors</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3"></div>
                      <span>Multiple sites requiring targeted notification delivery</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <h2 className="text-3xl lg:text-4xl font-light mb-6">
                Integrated
                <span className="font-semibold block">Solution</span>
              </h2>
              
              <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Architecture Overview</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>ERP triggers → ASP.NET API → SignalR → FCM → Mobile Devices</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Unique device token storage for targeted delivery</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>Site-specific notification routing and filtering</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                    <span>JWT secured endpoints with IIS deployment</span>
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
              System
              <span className="font-semibold block">Features</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Comprehensive notification system with ERP integration and real-time mobile delivery.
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
              <span className="font-semibold block">Workflow</span>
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
              Business
              <span className="font-semibold block">Impact</span>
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
            <h3 className="text-2xl font-semibold text-blue-300 mb-4 text-center">Technical Achievements</h3>
            <div className="grid md:grid-cols-2 gap-6 text-slate-300">
              <div className="space-y-3">
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Successfully integrated ASP.NET Core SignalR with Firebase FCM for hybrid notification delivery</span>
                </p>
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt=0.5 flex-shrink-0" />
                  <span>Implemented unique device token storage eliminating redundant data and improving performance</span>
                </p>
              </div>
              <div className="space-y-3">
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Designed site-specific notification routing with ERP event-driven triggers</span>
                </p>
                <p className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Deployed enterprise solution on IIS with JWT security and reliable performance</span>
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
              Need Real-time Business
              <span className="font-semibold block">Notifications?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's build integrated notification solutions that connect your ERP systems with mobile workforce in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Discuss Your Project
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                View Integration Patterns
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}