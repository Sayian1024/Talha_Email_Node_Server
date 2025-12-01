import { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Zap, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  BarChart3,
  PieChart,
  TrendingUp,
  Database,
  Shield,
  Cpu,
  Monitor,
  Smartphone,
  Laptop,
} from 'lucide-react';

//logo
import { useNavigate } from 'react-router-dom';
import Mecatech from '../../assets/logo/mecatech_logo.png';
import ATC from '../../assets/logo/atc-logo.webp';
import Revive from '../../assets/logo/revive-pharma-logo.png';
import StriveSports from '../../assets/logo/strive_sports_logo.png';
import J5_Resort from '../../assets/logo/J5_resort_logo.jpg';

//images. 
import Main_Dashboard from '../../assets/images/Dashboard_Images/exective_summary.png';
import fincaialDashboard from '../../assets/images/Dashboard_Images/finicial_dashboard.png';
import salesDashboard from '../../assets/images/Dashboard_Images/sales.png';
import inventoryDashboard from '../../assets/images/Dashboard_Images/inventory.png';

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

interface Dashboard {
  industry: string;
  description: string;
  keyMetrics: string[];
}

interface TechStack {
  [key: string]: string[];
}

interface ClientLogo {
  name: string;
  logo: string;
}

interface DashboardImage {
  image: string;
  title: string;
  type: string;
}

export default function AnalyticsPlatformCaseStudy() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string>(Main_Dashboard);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats: Stat[] = [
    { icon: Users, value: '50+', label: 'Companies Using' },
    { icon: Calendar, value: '1 Year', label: 'Development' },
    { icon: Zap, value: '99.9%', label: 'Reliability' }
  ];

  const features: Feature[] = [
    {
      icon: BarChart3,
      title: 'Financial Analytics',
      description: 'Comprehensive financial reporting and analysis across all business units.',
      modules: ['Single Ledger', 'Payables', 'Receivables', 'Income Statement', 'Bank Balance Summary']
    },
    {
      icon: PieChart,
      title: 'Sales Analytics',
      description: 'Real-time sales performance tracking and booking reports.',
      modules: ['Sales Booking Report', 'Revenue Analysis', 'Customer Analytics', 'Product Performance']
    },
    {
      icon: TrendingUp,
      title: 'Operational Metrics',
      description: 'Key performance indicators for business operations and production.',
      modules: ['Production Metrics', 'Inventory Analysis', 'HRMS Integration', 'Status Reports']
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Centralized data processing and management system.',
      modules: ['Data Integration', 'Real-time Sync', 'Historical Data', 'Custom Reporting']
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security with compliance reporting.',
      modules: ['Role-based Access', 'Audit Logs', 'Data Encryption', 'Compliance Reports']
    },
    {
      icon: Cpu,
      title: 'AI Insights',
      description: 'Predictive analytics and intelligent business insights.',
      modules: ['Trend Analysis', 'Forecasting', 'Anomaly Detection', 'Smart Alerts']
    }
  ];

  const dashboards: Dashboard[] = [
    {
      industry: 'HVAC Manufacturing',
      description: 'Specialized dashboard for heating, ventilation, and air conditioning manufacturers',
      keyMetrics: ['Production Efficiency', 'Inventory Turnover', 'Service Revenue', 'Equipment Performance']
    },
    {
      industry: 'Event Management',
      description: 'Real-time event analytics and booking management system',
      keyMetrics: ['Event Attendance', 'Revenue per Event', 'Customer Satisfaction', 'Booking Conversion']
    },
    {
      industry: 'Pharmaceutical',
      description: 'Compliance-focused analytics for pharmaceutical manufacturing',
      keyMetrics: ['Batch Quality', 'Regulatory Compliance', 'Supply Chain', 'Research Pipeline']
    },
    {
      industry: 'Sports Manufacturing',
      description: 'Performance analytics for sports equipment manufacturing',
      keyMetrics: ['Product Performance', 'Market Share', 'Retail Analytics', 'Seasonal Trends']
    }
  ];

  const techStack: TechStack = {
    frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Redux'],
    backend: ['Node.js', 'Express', 'Javascript', 'REST APIs'],
    database: ['Microsoft SQL Server'],
    analytics: ['Custom Algorithms']
  };

  const commonModules = [
    'Accounts Payable & Receivable',
    'General Ledger Management',
    'Inventory Tracking',
    'Sales Reporting',
    'HRMS Integration',
    'Production Monitoring',
    'Bank Reconciliation',
    'Custom Dashboard Builder'
  ];

  const clientLogos: ClientLogo[] = [
    { name: 'HVAC Corp', logo: Mecatech },
    { name: 'Event Masters', logo: J5_Resort },
    { name: 'Pharma Solutions', logo: Revive },
    { name: 'Sports Gear Inc', logo: StriveSports },
    { name: 'Surgical Manufacturing', logo: ATC },
  ];

  const dashboardImages: DashboardImage[] = [
    { image: Main_Dashboard, title: 'Executive Summary', type: 'Main Dashboard' },
    { image: fincaialDashboard, title: 'Financial Dashboard', type: 'Financial Reports' },
    { image: salesDashboard, title: 'Sales Analytics', type: 'Sales Dashboard' },
    { image: inventoryDashboard, title: 'Inventory Management', type: 'Inventory View' }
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
            
            <a href="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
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
          <div className="absolute w-80 h-80 bg-purple-500/10 rounded-full blur-3xl bottom-20 left-1/4 animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center mb-6 space-x-3">
                <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm font-medium">
                  Analytics Platform
                </span>
                <div className="flex items-center text-blue-400">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Multi-Industry</span>
                </div>
              </div>

              <h1 className="text-5xl lg:text-6xl font-light mb-6 leading-tight">
                Enterprise
                <br />
                <span className="font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Analytics Platform
                </span>
              </h1>

              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                A comprehensive analytics platform serving multiple industries with customized dashboards, 
                real-time reporting, and AI-powered insights. Unified financial, sales, and operational 
                analytics in one powerful platform.
              </p>

              <div className="flex flex-wrap gap-6 mb-8">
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
                  View Live Demo
                  <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                  <Github className="mr-2 w-5 h-5" />
                  Source Code
                </button>
              </div>
            </div>

            {/* Dashboard Preview in Hero */}
            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative">
                {/* Main Dashboard Frame */}
                <div className="relative bg-slate-800/50 border border-slate-700 rounded-2xl p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-slate-400 text-sm">dashboard.exe</span>
                    </div>
                    <Monitor className="w-5 h-5 text-blue-400" />
                  </div>
                  
                  <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
                    <img 
                      src={Main_Dashboard} 
                      alt="Dashboard Preview"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                    Live Preview
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -left-4 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Laptop className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-slate-300">Real-time</span>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="w-4 h-4 text-blue-400" />
                    <span className="text-xs text-slate-300">Mobile Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Platform
              <span className="font-semibold block">Preview</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Modern, intuitive dashboards designed for different industries with real-time data visualization.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Main Dashboard Image */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative bg-slate-700/30 border border-slate-600 rounded-2xl p-4 overflow-hidden">
                <div className="bg-slate-800 rounded-lg overflow-hidden">
                  <img 
                    src={selectedImage} 
                    alt="Dashboard Preview"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                  {dashboardImages.find(img => img.image === selectedImage)?.type || 'Dashboard'}
                </div>
              </div>
            </div>

            {/* Secondary Dashboard Images */}
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {dashboardImages.map((dashboard, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(dashboard.image)}
                    className={`relative group overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                      selectedImage === dashboard.image 
                        ? 'border-blue-500 scale-105 shadow-lg shadow-blue-500/20' 
                        : 'border-slate-600 hover:border-slate-400'
                    }`}
                  >
                    <div className="bg-slate-800 overflow-hidden aspect-video">
                      <img 
                        src={dashboard.image} 
                        alt={dashboard.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 ${
                      selectedImage === dashboard.image ? 'opacity-100' : ''
                    }`}>
                      <div className="text-left">
                        <div className="text-white text-sm font-semibold">{dashboard.title}</div>
                        <div className="text-blue-300 text-xs">{dashboard.type}</div>
                      </div>
                    </div>
                    {selectedImage === dashboard.image && (
                      <div className="absolute top-2 right-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              
              {/* Dashboard Features */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: BarChart3, label: 'Real-time Data', color: 'text-blue-400' },
                  { icon: PieChart, label: 'Visual Reports', color: 'text-cyan-400' },
                  { icon: TrendingUp, label: 'Trend Analysis', color: 'text-green-400' },
                  { icon: Shield, label: 'Secure Access', color: 'text-purple-400' }
                ].map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-slate-800/50 rounded-lg">
                      <IconComponent className={`w-4 h-4 ${feature.color}`} />
                      <span className="text-slate-300 text-sm">{feature.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Trusted By
              <span className="font-semibold block">Industry Leaders</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Join 50+ companies that rely on our analytics platform for data-driven decision making.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="w-full flex justify-center">
            <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-center ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {clientLogos.map((client: ClientLogo, index: number) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="mb-3 flex items-center justify-center h-16 w-32">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`}
                      className="max-h-12 max-w-full object-contain"
                    />
                  </div>
                  <div className="text-sm font-semibold text-slate-300 text-center">{client.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the sections remain the same */}
      {/* Overview Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-3xl lg:text-4xl font-light mb-6">
                Analytics
                <span className="font-semibold block">Platform Overview</span>
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                The Enterprise Analytics Platform was designed to provide unified business intelligence 
                across multiple industries while maintaining industry-specific customization. Each 
                dashboard is tailored to specific business needs while sharing common core modules.
              </p>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                From HVAC manufacturing metrics to pharmaceutical compliance tracking, the platform 
                delivers real-time insights with customizable reporting and AI-powered analytics.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">85%</div>
                  <div className="text-sm text-slate-400">Faster Decision Making</div>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-cyan-400">60%</div>
                  <div className="text-sm text-slate-400">Reduced Reporting Time</div>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4">Multi-Industry Approach</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-blue-100 mb-2">Common Core Modules</h4>
                    <p className="text-blue-50 text-sm">
                      Shared financial, inventory, and operational modules across all industries
                    </p>
                  </div>
                  <div className="p-4 bg-black/20 rounded-lg">
                    <h4 className="font-semibold text-cyan-100 mb-2">Industry-Specific Dashboards</h4>
                    <p className="text-cyan-50 text-sm">
                      Customized analytics and KPIs for each industry vertical
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Dashboards Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Industry-Specific
              <span className="font-semibold block">Dashboards</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Customized analytics solutions for different industries with shared core functionality.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {dashboards.map((dashboard, index) => (
              <div
                key={index}
                className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-blue-500/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <h3 className="text-2xl font-semibold mb-4 text-white">{dashboard.industry}</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">{dashboard.description}</p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-400 text-sm mb-3">Key Metrics:</h4>
                  {dashboard.keyMetrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex items-center text-slate-400 group-hover:text-slate-300 transition-colors">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-400" />
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Modules Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Shared
              <span className="font-semibold block">Core Modules</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Common functionality shared across all industry dashboards for consistent user experience.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {commonModules.map((module, index) => (
              <div
                key={index}
                className={`p-4 bg-slate-700/30 border border-slate-600 rounded-lg text-center hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-300 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  {module}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Platform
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
              Ready to Transform
              <span className="font-semibold block">Your Analytics?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's build a customized analytics platform that delivers insights across your entire organization.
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