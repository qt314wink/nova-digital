import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import NeoInput from '../components/ui/NeoInput';
import NeoButton from '../components/ui/NeoButton';
import NeoCard from '../components/ui/NeoCard';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Creative Street', 'San Francisco, CA 94102'],
      color: 'bg-neo-orange',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (415) 555-1234', 'Mon-Fri 9am-6pm PST'],
      color: 'bg-neo-blue',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['hello@novadigital.com', 'support@novadigital.com'],
      color: 'bg-neo-purple',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
      color: 'bg-neo-cyan',
    },
  ];

  return (
    <div>
      <SEO
        title="Contact Us - Start Your Project"
        description="Get in touch with NOVA Digital for your next creative project. Based in San Francisco, working with clients worldwide."
        keywords={['contact creative agency', 'hire designers', 'web design consultation', 'San Francisco agency']}
        location={{ name: 'NOVA Digital', address: '123 Creative Street', city: 'San Francisco', region: 'CA', country: 'US' }}
      />

      {/* Hero */}
      <section className="bg-neo-orange text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <NeoBadge className="mb-6 bg-white text-neo-orange">Get in Touch</NeoBadge>
            <h1 className="neo-title mb-6">Let's Talk</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Have a project in mind? We'd love to hear about it. Drop us a line and we'll get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <NeoCard className="p-6 h-full text-center">
                  <div className={`w-14 h-14 ${item.color} neo-border flex items-center justify-center mx-auto mb-4`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  {item.details.map((detail, i) => (
                    <p key={i} className="text-sm text-neo-black/70">{detail}</p>
                  ))}
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <NeoBadge className="mb-4">Send a Message</NeoBadge>
              <h2 className="neo-subtitle mb-6">Start a Conversation</h2>

              {submitted ? (
                <motion.div
                  className="neo-card p-8 text-center bg-neo-success/10"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <CheckCircle className="w-16 h-16 text-neo-success mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-neo-black/70">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <NeoInput
                      label="Name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <NeoInput
                      label="Email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <NeoInput
                    label="Subject"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                  <div>
                    <label className="block mb-2 text-sm font-bold uppercase tracking-wider">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="neo-input resize-y"
                      required
                    />
                  </div>
                  <NeoButton type="submit" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </NeoButton>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <NeoBadge className="mb-4">Find Us</NeoBadge>
              <h2 className="neo-subtitle mb-6">Visit Our Studio</h2>
              <div className="neo-border overflow-hidden" style={{ boxShadow: '6px 6px 0px 0px #1A1A2E' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555096471!2d-122.50764017948502!3d37.75780956920463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Business Location"
                />
              </div>
              <div className="mt-6 neo-card p-6">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-neo-orange" />
                  Quick Response Guarantee
                </h3>
                <p className="text-sm text-neo-black/70">
                  We respond to all inquiries within 24 hours. For urgent matters, call us directly at +1 (415) 555-1234.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="neo-section bg-neo-black text-white">
        <div className="neo-container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="neo-subtitle mb-4">Prefer to Browse?</h2>
            <p className="text-white/70 mb-6 max-w-xl mx-auto">
              Check out our services page to learn more about what we offer.
            </p>
            <a href="/services" className="neo-button bg-neo-orange inline-flex items-center gap-2">
              View Services
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
