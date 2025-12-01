import { useEffect, useRef, useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Ops from '../assets/images/Server_Management.svg';

export default function Blog() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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

  const articles = [
    {
      title: "SQL Backup Replication Case Study: Ensuring Data Integrity",
      excerpt: "A deep dive into a successful SQL backup replication project that safeguarded critical business data.",
      category: "Ops & Maintenance",
      readTime: "10 min read",
      image: Ops,
      route: "/case-study/SQLBackupShare" // Specific route for this case study
    },
    {
      title: "Real Time Notification System with SignalR and Flutter",
      excerpt: "Building a robust real-time notification system using SignalR for backend and Flutter for cross-platform mobile apps.",
      category: "Mobile Application Development",
      readTime: "8 min read",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      route: "/case-study/realTimeNotification"
    },
    // {
    //   title: "5 Lessons from Building SaaS Apps for SMEs",
    //   excerpt: "Real-world insights from delivering SaaS solutions to 150+ clients across diverse industries and business sizes.",
    //   category: "SaaS Development",
    //   readTime: "6 min read",
    //   image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
    //   route: "/blog/saas-lessons"
    // },
    // {
    //   title: "The Future of Flutter in Enterprise App Development",
    //   excerpt: "Exploring how Flutter is revolutionizing enterprise mobile development with cross-platform capabilities and native performance.",
    //   category: "Mobile Development",
    //   readTime: "10 min read",
    //   image: "https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg",
    //   route: "/blog/flutter-enterprise"
    // }
  ];

  // Handle article click
  const handleArticleClick = (route: string) => {
    navigate(route);
  };

  return (
    <section id="blog" ref={sectionRef} className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl bottom-32 -right-48 animate-pulse delay-1000"></div>
        <div className="absolute w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl top-1/3 left-1/4 animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Insights & Articles</span>
            <h2 className="text-4xl lg:text-5xl font-light mt-4 mb-6">
              Latest from
              <span className="font-semibold block">The Blog</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
            <p className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto">
              Sharing knowledge about software development, project management, and building scalable solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                onClick={() => handleArticleClick(article.route)}
                className={`group relative bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/80 transition-all duration-500"></div>
                </div>

                {/* Category Badge - Always Visible */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-blue-400/30">
                    {article.category}
                  </span>
                </div>

                {/* Content - Appears on Hover */}
                <div className="relative z-10 h-96 flex flex-col justify-end p-6 transform transition-all duration-500 group-hover:translate-y-0 translate-y-8">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    <div className="flex items-center gap-2 text-sm text-slate-300 mb-3">
                      <BookOpen className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-slate-300 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="inline-flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Title Overlay - Visible by default, hides on hover */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-6 bg-gradient-to-t from-slate-900/90 to-transparent transition-opacity duration-500 group-hover:opacity-0">
                  <h3 className="text-xl font-semibold text-white">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300 mt-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/blog')}
              className="inline-flex items-center px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 border border-blue-400/30"
            >
              View All Articles
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
}