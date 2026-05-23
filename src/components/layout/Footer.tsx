import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const footerLinks = {
  company: [
    { label: 'About', href: '/about' },
    { label: 'Team', href: '/team' },
    { label: 'Careers', href: '/careers' },
    { label: 'Showcase', href: '/showcase' },
    { label: 'Events', href: '/events' },
  ],
  resources: [
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
    { label: 'Store', href: '/store' },
    { label: 'Dashboard', href: '/blog/dashboard' },
  ],
  social: [
    { label: 'Twitter', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Dribbble', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-neo-black text-white pt-20 pb-8">
      <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-neo-orange border-2 border-white flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                NOVA<span className="text-neo-orange">.</span>
              </span>
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed">
              Bold digital experiences that push boundaries and deliver results.
            </p>
            <div className="flex gap-3">
              {footerLinks.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 border-2 border-white/30 flex items-center justify-center hover:bg-neo-orange hover:border-neo-orange transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-neo-orange">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-neo-orange">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-neo-orange">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-neo-orange shrink-0 mt-0.5" />
                <span className="text-white/70">
                  123 Creative Street<br />
                  San Francisco, CA 94102
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-neo-orange shrink-0" />
                <a href="tel:+14155551234" className="text-white/70 hover:text-white transition-colors">
                  +1 (415) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-neo-orange shrink-0" />
                <a href="mailto:hello@novadigital.com" className="text-white/70 hover:text-white transition-colors">
                  hello@novadigital.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} NOVA Digital. All rights reserved.
          </p>
          <motion.div
            className="flex gap-6 text-sm text-white/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('nova-restart-tour'))}
              className="hover:text-white transition-colors"
            >
              Restart Tour
            </button>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
