import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Zap, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  Smartphone, 
  Wifi, 
  Server, 
  LogIn, 
  Layout, 
  ShoppingCart, 
  CreditCard, 
  Contact, 
  Shield 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import server_connection from '../../assets/images/sanva_mobile_images/server_connection.jpg';

// Import your mobile app screens

import login_screen from '../../assets/images/sanva_mobile_images/login_image.jpg';
import dashboard from '../../assets/images/sanva_mobile_images/Dashboard.jpg';
import sales_order from '../../assets/images/sanva_mobile_images/sales_order.jpg';
import view_orders from '../../assets/images/sanva_mobile_images/final_order.jpg';
import ledger_view from '../../assets/images/sanva_mobile_images/ledger_image.jpg';
import payment_screen from '../../assets/images/sanva_mobile_images/payment_details.jpg';
import contact_settings from '../../assets/images/sanva_mobile_images/profile_image.jpg';
import server_status from '../../assets/images/sanva_mobile_images/server_connection.jpg';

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
}

interface TechStack {
  [key: string]: string[];
}

interface Screen {
  name: string;
  description: string;
  image: string;
}

export default function MobileAppCaseStudy() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [selectedScreen, setSelectedScreen] = useState<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats: Stat[] = [
    { icon: Users, value: '30+', label: 'Active Users' },
    { icon: Calendar, value: '1.5 Months', label: 'Development' },
    { icon: Zap, value: '99.5%', label: 'Uptime' }
  ];

  const features: Feature[] = [
    {
      icon: Server,
      title: 'Server Connection',
      description: 'Secure and efficient server communication with real-time status monitoring.',
      modules: ['SSL Encryption', 'Data Compression', 'Error Handling']
    },
    {
      icon: LogIn,
      title: 'Authentication',
      description: 'Secure login system with user credentials and session management.',
      modules: ['User Authentication', 'Password Encryption', 'Session Management']
    },
    {
      icon: Layout,
      title: 'Dashboard',
      description: 'Comprehensive overview with key metrics and quick actions.',
      modules: ['Sales Overview', 'Order Statistics', 'Account Summary', 'Quick Actions']
    },
    {
      icon: ShoppingCart,
      title: 'Sales Order Management',
      description: 'Complete order creation and management system for distributors.',
      modules: ['New Order Creation', 'Order History', 'Order Tracking', 'Customer Management']
    },
    {
      icon: CreditCard,
      title: 'Payment Processing',
      description: 'Secure payment handling with receipt upload and verification.',
      modules: ['Payment Entry', 'Receipt Upload']
    },
    {
      icon: Contact,
      title: 'Contact & Profile',
      description: 'User profile management and contact information handling.',
      modules: ['Profile Management', 'Contact Details', 'Image Upload', 'Password Change']
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Advanced security features for data protection and user privacy.',
      modules: ['Data Encryption', 'Secure Storage', 'Access Control', 'Audit Logs']
    }
  ];

  const techStack: TechStack = {
    frontend: ['Flutter', 'Dart', 'Velocityx', 'Getx State Management'],
    backend: ['Asp.Net Core', 'C#', 'REST APIs', 'Jwt Token Authentication'],
    database: ['SQL Server'],
    services: ['Image Processing', 'Cloud Storage', 'New Bulk Order', 'Order History', 'Ledger View']
  };

  const screens: Screen[] = [
    { 
      name: 'Server Connection', 
      description: 'Server communication and sync status',
      image: server_status
    },
    { 
      name: 'Login Screen', 
      description: 'Secure user authentication',
      image: login_screen
    },
    { 
      name: 'Dashboard', 
      description: 'Business overview and key metrics',
      image: dashboard
    },
    { 
      name: 'Sales Order', 
      description: 'Order creation and management',
      image: sales_order
    },
    { 
      name: 'View Orders', 
      description: 'Order history and details',
      image: view_orders
    },
    { 
      name: 'Ledger View', 
      description: 'Multiple account management',
      image: ledger_view
    },
    { 
      name: 'Payment Screen', 
      description: 'Payment processing with receipt upload',
      image: payment_screen
    },
    { 
      name: 'Contact & Settings', 
      description: 'Profile management and password change',
      image: contact_settings
    }
  ];

  const nextScreen = () => {
    setSelectedScreen((prev) => (prev + 1) % screens.length);
  };

  const prevScreen = () => {
    setSelectedScreen((prev) => (prev - 1 + screens.length) % screens.length);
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
      {/* Hero Section */}
<section className="relative pt-32 pb-20 overflow-hidden">
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
    <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-1/2 -right-48 animate-pulse delay-1000"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="inline-flex items-center mb-6 space-x-3">
          <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm font-medium">
            Flutter Mobile Development
          </span>
          <div className="flex items-center text-blue-400">
            <Zap className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">Live Project</span>
          </div>
        </div>

        <h1 className="text-5xl lg:text-6xl font-light mb-6 leading-tight">
          Distributor
          <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent block">
            Mobile Suite
          </span>
        </h1>

        <p className="text-lg text-slate-300 mb-6 leading-relaxed">
          A complete field sales automation solution built with Flutter. 
          Transform your distributor operations with real-time order management, 
          secure payment processing, and offline capabilities.
        </p>

        {/* Feature Points */}
        <div className="space-y-3 mb-8">
          {[
            '✓ Real-time order synchronization',
            '✓ Offline functionality',
            '✓ Secure payment processing',
            '✓ Customer relationship management'
          ].map((point, index) => (
            <div key={index} className="flex items-center text-slate-300">
              <span className="text-green-400 mr-3">{point.split('✓')[0]}</span>
              {point.split('✓')[1]}
            </div>
          ))}
        </div>

        {/* <div className="flex flex-col sm:flex-row gap-4">
          <button className="group inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all duration-300">
            Explore Features
            <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group inline-flex items-center justify-center px-6 py-3 border border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
            Download APK
          </button>
        </div> */}
      </div>

      {/* Floating Mobile Preview */}
      <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="relative w-72 mx-auto">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-lg opacity-20 animate-pulse"></div>
          <div className="relative w-72 h-[500px] bg-gray-900 rounded-[2rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-5 bg-gray-800 rounded-b-2xl z-10"></div>
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src={screens[0].image} 
                alt="App Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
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
                Mobile App
                <span className="font-semibold block">Overview</span>
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                The Electric Distributor Mobile App was designed to empower field sales teams with 
                real-time access to customer data, order management, and payment processing capabilities. 
                Before this solution, sales representatives relied on manual paperwork and delayed sync.
              </p>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                The app provides seamless offline functionality, secure payment processing with receipt 
                upload, and real-time synchronization when connectivity is restored.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">70%</div>
                  <div className="text-sm text-slate-400">Faster Order Processing</div>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-cyan-400">90%</div>
                  <div className="text-sm text-slate-400">Reduction in Paperwork</div>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4">Challenge & Solution</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-blue-100 mb-2">Before Mobile App</h4>
                    <p className="text-blue-50 text-sm">
                      Manual order entries, delayed payments, paperwork errors, and no real-time inventory access.
                    </p>
                  </div>
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-cyan-100 mb-2">After Mobile App</h4>
                    <p className="text-cyan-50 text-sm">
                      Instant order processing, digital payments, real-time sync, and complete mobility for sales teams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Screens Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              App
              <span className="font-semibold block">Screens</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Comprehensive mobile interface designed for electric distributors with intuitive navigation and robust functionality.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          {/* Mobile Frame Container */}
          <div className="flex justify-center mb-12">
            <div className="relative w-80 h-[600px] bg-gray-900 rounded-[3rem] border-[14px] border-gray-800 shadow-2xl overflow-hidden">
              {/* Mobile Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-800 rounded-b-2xl z-10"></div>
              
              {/* Screen Content */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={screens[selectedScreen].image} 
                  alt={screens[selectedScreen].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-0 right-0 text-center">
                  <div className="inline-block bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                    <h3 className="text-white font-semibold text-sm">{screens[selectedScreen].name}</h3>
                    <p className="text-slate-300 text-xs">{screens[selectedScreen].description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-6 mb-8">
            <button 
              onClick={prevScreen}
              className="p-3 bg-slate-700/50 rounded-full hover:bg-slate-600/50 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            
            <div className="flex gap-2">
              {screens.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedScreen(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === selectedScreen ? 'bg-blue-500 scale-125' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={nextScreen}
              className="p-3 bg-slate-700/50 rounded-full hover:bg-slate-600/50 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white rotate-180" />
            </button>
          </div>

          {/* Screen Thumbnails */}
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-4">
            {screens.map((screen, index) => (
              <button
                key={index}
                onClick={() => setSelectedScreen(index)}
                className={`relative group overflow-hidden rounded-lg border-2 transition-all ${
                  index === selectedScreen ? 'border-blue-500 scale-105' : 'border-slate-600 hover:border-slate-400'
                }`}
              >
                <img 
                  src={screen.image} 
                  alt={screen.name}
                  className="w-full h-20 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-medium text-center px-1">{screen.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Key
              <span className="font-semibold block">Features</span>
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-blue-500/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="p-3 bg-blue-500/20 rounded-lg w-fit mb-4 group-hover:bg-blue-500/30 transition-colors">
                    <IconComponent className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-slate-300 mb-4 leading-relaxed text-sm">{feature.description}</p>
                  
                  <div className="space-y-2">
                    {feature.modules.map((module, modIndex) => (
                      <div key={modIndex} className="flex items-center text-slate-400 group-hover:text-slate-300 transition-colors text-sm">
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

      {/* Tech Stack Section */}
      <section className="py-20">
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
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Ready to Build
              <span className="font-semibold block">Your Mobile App?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss how we can create a powerful mobile solution for your business needs.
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