import { Mail, Linkedin, Github, Briefcase, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Mail, href: 'mailto:talhasaeed.dev@gmail.com', label: 'Email' },
    { icon: Linkedin, href: 'https://linkedin.com/in/talhasaeed', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/talhasaeed', label: 'GitHub' },
    { icon: Briefcase, href: 'https://upwork.com/freelancers/talhasaeed', label: 'Upwork' }
  ];

  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Talha<span className="text-blue-400">Saeed</span>
            </h3>
            <p className="text-slate-400 leading-relaxed">
              Full Stack Engineer specializing in building scalable ERP, HRMS, and SaaS solutions.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Tech Stack', 'Experience', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-400">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Talha Saeed
          </p>
          <p className="mt-2 text-sm">
            {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
