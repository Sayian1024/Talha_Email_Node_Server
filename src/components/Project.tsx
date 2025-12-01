import { useEffect, useRef, useState } from 'react';
import { ExternalLink, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import HRMS_Login from '../assets/images/HRMS_Login.png';
import HVAC from '../assets/images/MecatechLoginPic.png';
import turnWebsite from '../assets/images/turnKeysol.png';
import bizStackSolution from '../assets/images/website_bizstack.png'
import RTI_File_Management from '../assets/images/RTI_FileManagement.png';
import TrainManagement from '../assets/images/trainPIc.png';
import studentPortal from '../assets/images/studentPortal.png';
import complain from '../assets/images/complainServices.png';
import eventImage from '../assets/images/J5EventLogin.png';
import distribution_app from '../assets/images/mobile_app_login.jpg'
import ncec_mobile_app from '../assets/images/mobile_app_login.jpg'

//Extra Images
import mecatech_dashboard from '../assets/images/mectech_dashboard.png';
import mecatech_intent from '../assets/images/mecatech_cashIntentApproval.png';
import sanva_mobile_sales from '../assets/images/sanva_mobile_images/payment_details.jpg';
import sanva_mobile_dashboard from '../assets/images/sanva_mobile_images/Dashboard.jpg';
import turnkeyServices from '../assets/images/turnkeysol/service_page.png';
import turnketchoose from '../assets/images/turnkeysol/choose_page.png';
import bizstackServices from '../assets/images/bizStack_images/bizStackImages.png';
import bizStackservicesSol from '../assets/images/bizStack_images/bizServices.png';


//J5 Images
import EventDashboard from '../assets/images/J5/dashboard.png';
import Calendar from '../assets/images/J5/calendar.png';

//File Management 
import FileDashboard from '../assets/images/RTI_File_Management/dashboard.png';
import FileLogin from '../assets/images/RTI_File_Management/login.png';

//Complain Management System
import ComplainDashboard from '../assets/images/complain_images/dashboard.png';
import ComplainEnteries from '../assets/images/complain_images/enteries.png';

// Additional images for modals (you'll need to import these)
// import HRMS_Dashboard from '../assets/images/hrms_dashboard.png';
// import HRMS_Employee from '../assets/images/hrms_employee.png';
// import HVAC_Dashboard from '../assets/images/hvac_dashboard.png';
// import HVAC_Reports from '../assets/images/hvac_reports.png';

interface Project {
  id: number;
  title: string | JSX.Element;
  description: string;
  longDescription: string;
  category: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  featured: boolean;
  additionalImages?: string[]; // Add this for modal images
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentProject, setCurrentProject] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentModalImage, setCurrentModalImage] = useState(0);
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

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'erp', label: 'ERP Systems' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'dashboard', label: 'Dashboards' },
    { id: 'web', label: 'Web Applications' }
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: <>HRMS ERP System <br />(Under Development)</>,
      description: "Comprehensive Human Resource Management System with employee lifecycle management, payroll processing, and performance analytics.",
      longDescription: "A full-featured HRMS handling recruitment, onboarding, attendance, payroll, and performance management. Features role-based access control, automated workflows, and real-time reporting dashboards.",
      category: "erp",
      technologies: ["React", "Asp.Net Core", "Sql Server", "IIS", "JWT"],
      image: HRMS_Login,
      liveUrl: "#",
      featured: true,
      additionalImages: [HRMS_Login, HRMS_Login, HRMS_Login] // Replace with actual images
    },
    {
      id: 2,
      title: "School Parent Portal Mobile App",
      description: "Mobile application for parents to track student performance, attendance, and school activities in real-time.",
      longDescription: "Cross-platform mobile app enabling parents to monitor academic progress, attendance records, timetable, and communicate with teachers. Push notifications for important updates and events.",
      category: "mobile",
      technologies: ["Flutter", "Firebase", "REST API", "Push Notifications", "Sql Server"],
      image: ncec_mobile_app,
      liveUrl: "#",
      featured: true,
      additionalImages: [ncec_mobile_app, ncec_mobile_app, ncec_mobile_app]
    },
    {
      id: 3,
      title: "HVAC Executive Dashboard",
      description: "Real-time operational dashboard integrated with ERP for monitoring HVAC system performance and business metrics.",
      longDescription: "Interactive dashboard providing insights into equipment performance, maintenance schedules, customer metrics, and financial KPIs. Integrated with existing ERP for seamless data flow.",
      category: "dashboard",
      technologies: ["React", "Node js", "Sql Server", "Chart.js", "WebSocket"],
      image: HVAC,
      liveUrl: "#",
      featured: true,
      additionalImages: [HVAC, mecatech_dashboard, mecatech_intent]
    },
    {
      id: 4,
      title: "Turn Key Sol - Software House",
      description: "Professional website for software development company showcasing services, portfolio, and client solutions.",
      longDescription: "Modern, responsive website for software house featuring service offerings, case studies, team profiles, and client engagement platforms. Built with focus on lead generation and brand positioning.",
      category: "web",
      technologies: ["React", "Node.js", "CSS3", "Responsive Design", "SEO"],
      image: turnWebsite,
      liveUrl: "https://turnkeysol.llc/",
      featured: false,
      additionalImages: [turnWebsite, turnkeyServices, turnketchoose]
    },
    {
      id: 5,
      title: "BizStack Solutions - Healthcare",
      description: "Healthcare MIPS solutions website providing quality payment program services and compliance solutions.",
      longDescription: "Professional healthcare website specializing in MIPS (Merit-based Incentive Payment System) solutions. Features service explanations, compliance tools, and healthcare provider resources.",
      category: "web",
      technologies: ["React", "TypeScript", "Modern CSS", "Healthcare APIs", "Security"],
      image: bizStackSolution,
      liveUrl: "https://biztackcaresolution.com/",
      featured: false,
      additionalImages: [bizStackSolution, bizstackServices, bizStackservicesSol]
    },
    {
      id: 6,
      title: "Event Dashboard",
      description: "Business intelligence dashboard for Event Management, New Qureis, Total Profit, Revenue, Sales, Venu Book",
      longDescription: "Specialized dashboard for medicine distribution company tracking inventory levels, sales performance, regulatory compliance, and supply chain metrics with predictive analytics.",
      category: "dashboard",
      technologies: ["React", "Node Js", "Sql Server", "IIS"],
      image: eventImage,
      liveUrl: "https://dashboard.j5.erp.synctecho.com/",
      featured: false,
      additionalImages: [eventImage, EventDashboard, Calendar]
    },
    {
      id: 7,
      title: "Electric Distributor Mobile App",
      description: "Mobile application for electric distribution company with customer management and service tracking.",
      longDescription: "Enterprise mobile app for field technicians and customers to manage service requests, track installations, and monitor distribution network status with offline capabilities.",
      category: "mobile",
      technologies: ["Flutter", "Sql Server", "Asp.Net Core", "IIS"],
      image: distribution_app,
      liveUrl: "#",
      featured: false,
      additionalImages: [distribution_app, sanva_mobile_sales, sanva_mobile_dashboard]
    },
    {
      id: 8,
      title: "File Management System",
      description: "Digital file management system for textile mill with document tracking and approval workflows.",
      longDescription: "Comprehensive digital document management system replacing paper-based processes. Features document version control, approval workflows, audit trails, and secure access controls.",
      category: "web",
      technologies: ["React", "TypeScript", "SQL Server", "IIS", "Node js"],
      image: RTI_File_Management,
      liveUrl: "https://rtifile.synctechosoft.com/",
      featured: false,
      additionalImages: [RTI_File_Management, FileDashboard, FileLogin]
    },
    {
      id: 9,
      title: "Student Fee Portal",
      description: "Online fee payment and management system for educational institutions with multiple payment options.",
      longDescription: "Secure fee management portal supporting multiple payment gateways, installment plans, receipt generation, and automated reminders. Integrated with school management systems.",
      category: "web",
      technologies: ["React", "Node.js", "Sql Server", "PDF Generation"],
      image: studentPortal,
      liveUrl: "https://students.ncec.synctecho.com/",
      featured: false,
      additionalImages: [studentPortal]
    },
    {
      id: 10,
      title: "Complaint Management System (Under Development)",
      description: "Internal complaint tracking and resolution system with SLA monitoring and analytics.",
      longDescription: "Enterprise complaint management platform automating ticket creation, assignment, escalation, and resolution processes. Features SLA tracking, customer feedback, and performance analytics.",
      category: "erp",
      technologies: ["React", "Asp.Net Core", "Sql Server"],
      image: complain,
      liveUrl: "https://services.synctecho.com/",
      featured: false,
      additionalImages: [complain, ComplainDashboard, ComplainEnteries]
    },
    {
      id: 11,
      title: "Train Management System",
      description: "Manage the Train Internal System, User Schedule, Payment and Refund Management",
      longDescription: "Enterprise complaint management platform automating ticket creation, assignment, escalation, and resolution processes. Features SLA tracking, customer feedback, and performance analytics.",
      category: "erp",
      technologies: ["React", "Asp.Net Core", "Sql Server"],
      image: TrainManagement,
      liveUrl: "https://train-management-rho.vercel.app/",
      featured: false,
      additionalImages: [TrainManagement]
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const featuredProjects = projects.filter(project => project.featured);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const nextModalImage = () => {
    if (selectedProject?.additionalImages) {
      setCurrentModalImage((prev) => 
        (prev + 1) % selectedProject.additionalImages!.length
      );
    }
  };

  const prevModalImage = () => {
    if (selectedProject?.additionalImages) {
      setCurrentModalImage((prev) => 
        (prev - 1 + selectedProject.additionalImages!.length) % selectedProject.additionalImages!.length
      );
    }
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentModalImage(0);
  };

  const handleLiveUrlClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    if (url !== "#") {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentModalImage(0);
  };

  return (
    <>
      <section id="projects" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-purple-500/5 rounded-full blur-3xl bottom-32 -right-48 animate-pulse delay-1000"></div>
          <div className="absolute w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl top-1/3 left-1/4 animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Header Section */}
            <div className="text-center mb-16">
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
              <h2 className="text-4xl lg:text-5xl font-light mt-4 mb-6">
                Featured
                <span className="font-semibold block">Projects</span>
              </h2>
              <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
              <p className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto">
                Delivering enterprise-grade solutions across various industries with cutting-edge technology and user-centric design.
              </p>
            </div>

            {/* Featured Projects Carousel */}
            <div className="mb-20">
              <h3 className="text-2xl font-semibold text-center mb-8 text-blue-400">Highlighted Work</h3>
              <div className="relative bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700 overflow-hidden">
                <div className="relative h-96 lg:h-[500px]">
                  {featuredProjects.map((project, index) => (
                    <div
                      key={project.id}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        index === currentProject ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={typeof project.title === 'string' ? project.title : 'Project Image'}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-slate-900/70"></div>
                      <div className="absolute inset-0 flex items-center">
                        <div className="max-w-2xl mx-auto px-8 text-center">
                          <span className="inline-block px-4 py-2 bg-blue-500/80 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-blue-400/30 mb-4">
                            {project.category.toUpperCase()}
                          </span>
                          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            {project.title}
                          </h3>
                          <p className="text-lg text-slate-300 mb-6">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {project.technologies.slice(0, 4).map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="px-3 py-1 bg-slate-700/50 backdrop-blur-sm text-slate-300 text-sm rounded-full border border-slate-600"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex justify-center gap-4">
                            <button 
                              onClick={() => handleProjectClick(project)}
                              className="inline-flex items-center px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all border border-white/30"
                            >
                              View Details
                            </button>
                            <a 
                              href={project.liveUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              onClick={(e) => handleLiveUrlClick(e, project.liveUrl)}
                              className="inline-flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all border border-blue-400/30"
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              {project.liveUrl === "#" ? "Live Demo" : "Visit Website"}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevProject}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-700/50 transition-all border border-slate-600"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextProject}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-700/50 transition-all border border-slate-600"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Dots Indicator */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {featuredProjects.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentProject(index)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          index === currentProject ? 'bg-blue-500' : 'bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all border ${
                    activeFilter === filter.id
                      ? 'bg-blue-500 text-white border-blue-400/30'
                      : 'bg-slate-800/50 text-slate-300 border-slate-600 hover:bg-slate-700/50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className={`group relative bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={project.image}
                      alt={typeof project.title === 'string' ? project.title : 'Project Image'}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/80 transition-all duration-500"></div>
                  </div>

                  {/* Category Badge - Always Visible */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-blue-400/30">
                      {project.category}
                    </span>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="px-3 py-1 bg-yellow-500/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-yellow-400/30">
                        Featured
                      </span>
                    </div>
                  )}

                  {/* Content - Appears on Hover */}
                  <div className="relative z-10 h-80 flex flex-col justify-end p-6 transform transition-all duration-500 group-hover:translate-y-0 translate-y-8">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-slate-300 mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-all border border-blue-400/30">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Title Overlay - Visible by default, hides on hover */}
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-6 bg-gradient-to-t from-slate-900/90 to-transparent transition-opacity duration-500 group-hover:opacity-0">
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-300 mt-2">
                      <span>{project.category}</span>
                      <span>•</span>
                      <span>{project.technologies.length} technologies</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* CTA Section */}
            <div className="text-center">
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-12 border border-slate-700">
                <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4">
                  Interested in working together?
                </h3>
                <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                  Let's discuss your next project and bring your ideas to life with cutting-edge technology solutions.
                </p>
                <button
  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
  className="inline-flex items-center px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 border border-blue-400/30"
>
  Start a Project
  <ArrowRight className="ml-2 w-5 h-5" />
</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-slate-700">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-600 transition-all border border-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col lg:flex-row h-full">
              {/* Image Gallery */}
              <div className="lg:w-1/2 relative">
                <div className="relative h-64 lg:h-full bg-slate-900">
                  <img
                    src={selectedProject.additionalImages?.[currentModalImage] || selectedProject.image}
                    alt={`${typeof selectedProject.title === 'string' ? selectedProject.title : 'Project'} - Image ${currentModalImage + 1}`}
                    className="w-full h-full object-contain"
                  />
                  
                  {/* Navigation Arrows */}
                  {selectedProject.additionalImages && selectedProject.additionalImages.length > 1 && (
                    <>
                      <button
                        onClick={prevModalImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-slate-700/80 rounded-full flex items-center justify-center hover:bg-slate-600/80 transition-all border border-slate-600"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextModalImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-slate-700/80 rounded-full flex items-center justify-center hover:bg-slate-600/80 transition-all border border-slate-600"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {/* Image Dots */}
                  {selectedProject.additionalImages && selectedProject.additionalImages.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                      {selectedProject.additionalImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentModalImage(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentModalImage ? 'bg-blue-500' : 'bg-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:w-1/2 p-6 lg:p-8 overflow-y-auto">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-500/80 text-white text-sm font-semibold rounded-full border border-blue-400/30">
                    {selectedProject.category}
                  </span>
                  {selectedProject.featured && (
                    <span className="px-3 py-1 bg-yellow-500/80 text-white text-sm font-semibold rounded-full border border-yellow-400/30">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h2>

                <p className="text-slate-300 mb-6 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={(e) => handleLiveUrlClick(e, selectedProject.liveUrl)}
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all border border-blue-400/30"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {selectedProject.liveUrl === "#" ? "Live Demo" : "Visit Website"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}