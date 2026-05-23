import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Palette, Code, Rocket } from 'lucide-react';
import TiltCard from '../components/ui/TiltCard';
import NeoBadge from '../components/ui/NeoBadge';
import SEO from '../components/SEO';
import EmailCapture from '../components/EmailCapture';
import LivingGrid from '../components/LivingGrid';
import { useEffect, useState } from 'react';
import { blogApi, showcaseApi, eventsApi } from '../lib/supabase';
import type { BlogPost, ShowcaseItem, Event } from '../types';
import { formatDate, truncateText } from '../lib/utils';

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [works, setWorks] = useState<ShowcaseItem[]>([]);
  const [upcomingEvent, setUpcomingEvent] = useState<Event | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [blogData, showcaseData, eventsData] = await Promise.all([
        blogApi.getAll(),
        showcaseApi.getAll(),
        eventsApi.getAll(),
      ]);
      setPosts(blogData.slice(0, 3));
      setWorks(showcaseData.slice(0, 4));
      setUpcomingEvent(eventsData[0] || null);
    };
    fetchData();
  }, []);

  return (
    <div>
      <SEO
        title="Creative Digital Agency | Branding, Web Design & Development"
        description="NOVA Digital is a bold creative agency delivering stunning brand identities, websites, and digital experiences that drive results. Based in San Francisco."
        keywords={['creative agency', 'web design', 'branding', 'digital marketing', 'San Francisco agency', 'brand identity', 'UI UX design']}
        location={{ name: 'NOVA Digital', address: '123 Creative Street', city: 'San Francisco', region: 'CA', country: 'US' }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-neo-bg pattern-diagonal">
        <LivingGrid />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-neo-orange/20 rotate-12" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-neo-blue/20 -rotate-12" />
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-neo-purple/20 rotate-45 -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <NeoBadge variant="info" className="mb-6">
                <Sparkles className="w-3 h-3 mr-1" /> Creative Agency
              </NeoBadge>
            </motion.div>

            <motion.h1
              className="neo-title mb-6 leading-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              We Build<br />
              <span className="text-neo-orange">Bold Digital</span><br />
              Experiences
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-neo-black/70 mb-10 max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              NOVA Digital crafts stunning websites, brand identities, and digital products
              that push creative boundaries and drive real results.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/showcase" className="neo-button group">
                View Our Work
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="neo-button-outline">
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-3 border-neo-black rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-neo-orange rounded-full"
              animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <NeoBadge className="mb-4">What We Do</NeoBadge>
            <h2 className="neo-subtitle">Services That Deliver</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Palette,
                title: 'Brand Identity',
                description: 'Strategic brand design that captures your essence and resonates with your audience.',
                color: 'bg-neo-orange',
              },
              {
                icon: Code,
                title: 'Web Development',
                description: 'High-performance websites built with modern technologies and best practices.',
                color: 'bg-neo-blue',
              },
              {
                icon: Sparkles,
                title: 'UI/UX Design',
                description: 'User-centered design that creates intuitive and delightful experiences.',
                color: 'bg-neo-purple',
              },
              {
                icon: Rocket,
                title: 'Digital Strategy',
                description: 'Data-driven strategies that accelerate growth and maximize ROI.',
                color: 'bg-neo-cyan',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard>
                  <div className="neo-card p-6 h-full">
                    <div className={`w-14 h-14 ${feature.color} neo-border flex items-center justify-center mb-4`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-neo-black/70 leading-relaxed">{feature.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Work Section */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto">
          <motion.div
            className="flex items-end justify-between mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <NeoBadge className="mb-4">Portfolio</NeoBadge>
              <h2 className="neo-subtitle">Recent Work</h2>
            </div>
            <Link to="/showcase" className="neo-button-outline hidden sm:inline-flex">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {works.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to="/showcase">
                  <TiltCard maxTilt={10}>
                    <div className="neo-card overflow-hidden group">
                      <div className="relative overflow-hidden">
                        <img
                          src={work.image || '/placeholder.png'}
                          alt={work.title}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <NeoBadge variant="info">{work.category}</NeoBadge>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">{work.title}</h3>
                        <p className="text-sm text-neo-black/70">{truncateText(work.description, 100)}</p>
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto">
          <motion.div
            className="flex items-end justify-between mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <NeoBadge className="mb-4">Insights</NeoBadge>
              <h2 className="neo-subtitle">Latest from the Blog</h2>
            </div>
            <Link to="/blog" className="neo-button-outline hidden sm:inline-flex">
              All Posts
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/blog/${post.slug}`}>
                  <div className="neo-card overflow-hidden group h-full flex flex-col">
                    <div className="overflow-hidden">
                      <img
                        src={post.featured_image || '/placeholder.png'}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-xs font-bold uppercase tracking-wider text-neo-orange">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-neo-orange transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-neo-black/70 mb-4 flex-1">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-neo-black/50">
                        <span>{post.author}</span>
                        <span>{formatDate(post.created_at)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="py-16 bg-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <EmailCapture
            variant="banner"
            title="Stay in the Loop"
            description="Get weekly insights on design trends, creative strategy, and digital innovation delivered to your inbox."
            buttonText="Subscribe"
            tags={['Design', 'Strategy', 'Trends']}
          />
        </div>
      </section>

      {/* Upcoming Event Section */}
      {upcomingEvent && (
        <section className="neo-section bg-neo-orange">
          <div className="neo-container mx-auto">
            <motion.div
              className="neo-card bg-white p-8 sm:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <NeoBadge variant="danger" className="mb-4">Upcoming Event</NeoBadge>
                  <h2 className="neo-subtitle mb-4">{upcomingEvent.title}</h2>
                  <p className="text-neo-black/70 mb-6 leading-relaxed">{upcomingEvent.description}</p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-8 h-8 bg-neo-black flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-bold">{formatDate(upcomingEvent.event_date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-8 h-8 bg-neo-black flex items-center justify-center">
                        <Rocket className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-bold">{upcomingEvent.location}</span>
                    </div>
                  </div>
                  <Link to="/events" className="neo-button">
                    View All Events
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
                <div className="hidden lg:block">
                  <img
                    src={upcomingEvent.image || '/placeholder.png'}
                    alt={upcomingEvent.title}
                    className="w-full h-80 object-cover neo-border"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="neo-section bg-neo-black text-white">
        <div className="neo-container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="neo-title mb-6">Ready to Create Something Amazing?</h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Let's collaborate on your next project. We're always excited to work with ambitious brands and creators.
            </p>
            <Link to="/about" className="neo-button bg-neo-orange">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
