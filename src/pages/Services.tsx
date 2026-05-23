import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Code, Sparkles, Rocket, ArrowRight, ChevronDown, Check, Zap, Layers, Smartphone, Globe } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import NeoCard from '../components/ui/NeoCard';
import TiltCard from '../components/ui/TiltCard';

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Strategic brand design that captures your essence and resonates with your audience.',
    color: 'bg-neo-orange',
    features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy', 'Naming & Taglines', 'Brand Audit'],
    process: ['Discovery', 'Strategy', 'Design', 'Refinement', 'Delivery'],
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'High-performance websites built with modern technologies and best practices.',
    color: 'bg-neo-blue',
    features: ['Custom Development', 'CMS Integration', 'E-commerce', 'Web Apps', 'API Development', 'Performance Optimization'],
    process: ['Planning', 'Design', 'Development', 'Testing', 'Launch'],
  },
  {
    icon: Sparkles,
    title: 'UI/UX Design',
    description: 'User-centered design that creates intuitive and delightful experiences.',
    color: 'bg-neo-purple',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems', 'Accessibility'],
    process: ['Research', 'Ideation', 'Design', 'Test', 'Iterate'],
  },
  {
    icon: Rocket,
    title: 'Digital Strategy',
    description: 'Data-driven strategies that accelerate growth and maximize ROI.',
    color: 'bg-neo-cyan',
    features: ['Market Analysis', 'SEO Strategy', 'Content Strategy', 'Growth Hacking', 'Analytics', 'Conversion Optimization'],
    process: ['Audit', 'Strategy', 'Execution', 'Measure', 'Optimize'],
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Native and cross-platform mobile applications that users love.',
    color: 'bg-neo-success',
    features: ['iOS Development', 'Android Development', 'React Native', 'Flutter', 'App Store Optimization', 'Maintenance'],
    process: ['Concept', 'Design', 'Develop', 'Test', 'Deploy'],
  },
  {
    icon: Globe,
    title: 'Digital Marketing',
    description: 'Comprehensive marketing campaigns that drive engagement and conversions.',
    color: 'bg-neo-danger',
    features: ['Social Media', 'Email Marketing', 'PPC Campaigns', 'Influencer Marketing', 'Video Production', 'Analytics'],
    process: ['Research', 'Plan', 'Create', 'Launch', 'Analyze'],
  },
];

const pricingTiers = [
  {
    name: 'Starter',
    price: '$2,500',
    period: 'per project',
    description: 'Perfect for small businesses and startups.',
    features: ['1-page website', 'Basic brand kit', '2 revision rounds', '1 week delivery', 'Email support'],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$7,500',
    period: 'per project',
    description: 'Ideal for growing companies.',
    features: ['5-page website', 'Full brand identity', 'Unlimited revisions', '2 week delivery', 'Priority support', 'CMS integration', 'SEO optimization'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored',
    description: 'For large-scale projects.',
    features: ['Unlimited pages', 'Custom development', 'Dedicated team', 'Ongoing support', 'Strategy consulting', 'Training & documentation', 'SLA guarantee'],
    highlighted: false,
  },
];

export default function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  return (
    <div>
      <SEO
        title="Services - Branding, Web Design, Digital Strategy"
        description="Explore NOVA Digital's full range of creative services including brand identity, web development, UI/UX design, and digital strategy."
        keywords={['creative services', 'web design agency', 'brand identity', 'digital strategy', 'UI UX design']}
      />

      {/* Hero */}
      <section className="bg-neo-blue text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">What We Do</NeoBadge>
            <h1 className="neo-title mb-6">Our Services</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              End-to-end creative solutions designed to elevate your brand and drive measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">Expertise</NeoBadge>
            <h2 className="neo-subtitle">How We Can Help</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard maxTilt={8}>
                  <div className="neo-card p-6 h-full cursor-pointer" onClick={() => setExpandedService(expandedService === service.title ? null : service.title)}>
                    <div className={`w-14 h-14 ${service.color} neo-border flex items-center justify-center mb-4`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm text-neo-black/70 mb-4">{service.description}</p>
                    <div className="flex items-center gap-1 text-neo-orange font-bold text-sm">
                      <span>Learn More</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedService === service.title ? 'rotate-180' : ''}`} />
                    </div>

                    <AnimatePresence>
                      {expandedService === service.title && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 border-t-2 border-neo-black/10">
                            <p className="text-xs font-bold uppercase tracking-wider mb-2">Features</p>
                            <ul className="space-y-1 mb-4">
                              {service.features.map(f => (
                                <li key={f} className="text-sm flex items-center gap-2">
                                  <Check className="w-3 h-3 text-neo-success" /> {f}
                                </li>
                              ))}
                            </ul>
                            <p className="text-xs font-bold uppercase tracking-wider mb-2">Process</p>
                            <div className="flex items-center gap-2 flex-wrap">
                              {service.process.map((step, i) => (
                                <span key={step} className="text-xs flex items-center gap-1">
                                  <span className="w-5 h-5 bg-neo-black text-white rounded-full flex items-center justify-center text-[10px] font-bold">{i + 1}</span>
                                  {step}
                                  {i < service.process.length - 1 && <ArrowRight className="w-3 h-3 text-neo-black/30" />}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">Our Process</NeoBadge>
            <h2 className="neo-subtitle">How We Work</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { icon: Zap, step: '01', title: 'Discover', desc: 'Understand your goals' },
              { icon: Layers, step: '02', title: 'Strategize', desc: 'Plan the approach' },
              { icon: Palette, step: '03', title: 'Design', desc: 'Create visuals' },
              { icon: Code, step: '04', title: 'Build', desc: 'Develop solution' },
              { icon: Rocket, step: '05', title: 'Launch', desc: 'Deploy & optimize' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <NeoCard className="p-6 text-center h-full relative">
                  <div className="text-4xl font-bold text-neo-black/10 mb-2">{item.step}</div>
                  <div className="w-10 h-10 bg-neo-orange neo-border flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-xs text-neo-black/60">{item.desc}</p>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">Pricing</NeoBadge>
            <h2 className="neo-subtitle">Investment Plans</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={tier.highlighted ? 'md:-mt-4 md:mb-4' : ''}
              >
                <div className={`h-full flex flex-col ${tier.highlighted ? 'neo-card bg-neo-orange/5' : 'neo-card'}`}>
                  {tier.highlighted && (
                    <div className="bg-neo-orange text-white text-center py-2 text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-3xl font-bold">{tier.price}</span>
                      <span className="text-sm text-neo-black/60">{tier.period}</span>
                    </div>
                    <p className="text-sm text-neo-black/70 mb-6">{tier.description}</p>
                    <ul className="space-y-2 mb-6 flex-1">
                      {tier.features.map(f => (
                        <li key={f} className="text-sm flex items-center gap-2">
                          <Check className={`w-4 h-4 ${tier.highlighted ? 'text-neo-orange' : 'text-neo-success'}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href="/contact" className={`w-full text-center py-3 font-bold text-sm uppercase tracking-wider neo-border transition-all ${
                      tier.highlighted ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                    }`} style={{ boxShadow: '4px 4px 0px 0px #1A1A2E' }}>
                      Get Started
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
