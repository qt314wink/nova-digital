import { motion } from 'framer-motion';
import { Mail, Award, Coffee, Heart, Star } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import NeoCard from '../components/ui/NeoCard';
import TiltCard from '../components/ui/TiltCard';

const teamMembers = [
  {
    name: 'Sarah Chen',
    role: 'Creative Director',
    bio: '10+ years shaping brands for Fortune 500 companies. Believes great design starts with empathy.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    color: 'bg-neo-orange',
    stats: { projects: '120+', awards: '15' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Drinks 4 cups of matcha daily',
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead Developer',
    bio: 'Full-stack wizard who turns complex problems into elegant solutions. Open source contributor.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    color: 'bg-neo-blue',
    stats: { projects: '200+', awards: '8' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Built his first app at age 14',
  },
  {
    name: 'Elena Rodriguez',
    role: 'UX Lead',
    bio: 'Human-centered design advocate. Conducted research across 15 countries to understand global users.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    color: 'bg-neo-purple',
    stats: { projects: '95+', awards: '12' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Speaks 4 languages fluently',
  },
  {
    name: 'Alex Thompson',
    role: 'Brand Strategist',
    bio: 'Former agency founder who joined NOVA to focus on craft. Storyteller at heart.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    color: 'bg-neo-cyan',
    stats: { projects: '80+', awards: '10' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Has a collection of 200+ vintage posters',
  },
  {
    name: 'Priya Sharma',
    role: 'Motion Designer',
    bio: 'Brings interfaces to life with animation. Previously at Pixar and Google Creative Lab.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    color: 'bg-neo-success',
    stats: { projects: '60+', awards: '18' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Teaches animation workshops on weekends',
  },
  {
    name: 'James Wilson',
    role: 'Project Manager',
    bio: 'Keeps projects on track and teams happy. Certified Scrum Master with 8 years experience.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    color: 'bg-neo-danger',
    stats: { projects: '150+', awards: '5' },
    social: { linkedin: '#', twitter: '#', dribbble: '#' },
    funFact: 'Ran 3 marathons across different continents',
  },
];

const values = [
  { icon: Heart, title: 'People First', desc: 'We prioritize wellbeing and growth of our team' },
  { icon: Star, title: 'Excellence', desc: 'Good enough is never enough for us' },
  { icon: Award, title: 'Ownership', desc: 'Everyone takes pride in their craft' },
  { icon: Coffee, title: 'Balance', desc: 'Sustainable pace over burnout culture' },
];

export default function Team() {
  return (
    <div>
      <SEO
        title="Our Team - Creative Professionals"
        description="Meet the talented designers, developers, and strategists behind NOVA Digital's award-winning work."
        keywords={['design team', 'creative professionals', 'web designers', 'brand strategists']}
      />

      {/* Hero */}
      <section className="bg-neo-purple text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Our People</NeoBadge>
            <h1 className="neo-title mb-6">Meet the Team</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              A diverse group of creatives, strategists, and builders united by a passion for exceptional design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <NeoCard className="p-6 text-center h-full">
                  <div className="w-12 h-12 bg-neo-orange neo-border flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold mb-1">{value.title}</h3>
                  <p className="text-xs text-neo-black/60">{value.desc}</p>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">The Crew</NeoBadge>
            <h2 className="neo-subtitle">Creative Minds</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard maxTilt={6}>
                  <div className="neo-card overflow-hidden group">
                    <div className="relative overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neo-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                        <p className="text-sm text-white/80">{member.role}</p>
                      </div>
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href={member.social.linkedin} className="w-8 h-8 bg-white neo-border flex items-center justify-center hover:bg-neo-orange hover:text-white transition-colors text-xs font-bold">
                          in
                        </a>
                        <a href={member.social.twitter} className="w-8 h-8 bg-white neo-border flex items-center justify-center hover:bg-neo-orange hover:text-white transition-colors text-xs font-bold">
                          X
                        </a>
                        <a href={member.social.dribbble} className="w-8 h-8 bg-white neo-border flex items-center justify-center hover:bg-neo-orange hover:text-white transition-colors text-xs font-bold">
                          Dr
                        </a>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-neo-black/70 mb-4">{member.bio}</p>
                      <div className="flex items-center gap-4 mb-4 text-xs">
                        <span className="font-bold">{member.stats.projects} Projects</span>
                        <span className="font-bold">{member.stats.awards} Awards</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neo-orange">
                        <Heart className="w-3 h-3" />
                        <span className="italic">{member.funFact}</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="neo-section bg-neo-black text-white">
        <div className="neo-container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="neo-subtitle mb-4">Want to Join Us?</h2>
            <p className="text-white/70 mb-6 max-w-xl mx-auto">
              We're always looking for talented people who share our passion for great design.
            </p>
            <a href="/careers" className="neo-button bg-neo-orange inline-flex items-center gap-2">
              <Mail className="w-4 h-4" />
              View Openings
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
