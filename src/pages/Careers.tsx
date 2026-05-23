import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, DollarSign, Briefcase, ChevronDown, ArrowRight, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import NeoCard from '../components/ui/NeoCard';
import NeoModal from '../components/ui/NeoModal';
import NeoButton from '../components/ui/NeoButton';
import NeoInput from '../components/ui/NeoInput';

const jobs = [
  {
    id: '1',
    title: 'Senior UI Designer',
    department: 'Design',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$100k - $140k',
    description: 'Lead UI design projects for enterprise clients. Create pixel-perfect interfaces and maintain design systems.',
    requirements: ['5+ years UI design experience', 'Proficiency in Figma', 'Experience with design systems', 'Portfolio demonstrating strong visual design'],
    benefits: ['Health, dental, vision', '401k matching', 'Unlimited PTO', 'Remote-friendly', 'Learning stipend'],
    color: 'bg-neo-orange',
  },
  {
    id: '2',
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    salary: '$90k - $130k',
    description: 'Build responsive, accessible web applications using React and modern tooling. Collaborate with designers to bring visions to life.',
    requirements: ['3+ years React experience', 'TypeScript proficiency', 'CSS/Tailwind expertise', 'Understanding of web performance'],
    benefits: ['Health, dental, vision', '401k matching', 'Unlimited PTO', 'Home office stipend', 'Conference budget'],
    color: 'bg-neo-blue',
  },
  {
    id: '3',
    title: 'Brand Strategist',
    department: 'Strategy',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$85k - $120k',
    description: 'Develop comprehensive brand strategies for clients. Conduct market research and competitive analysis.',
    requirements: ['4+ years brand strategy experience', 'Strong research skills', 'Excellent written communication', 'Client-facing experience'],
    benefits: ['Health, dental, vision', '401k matching', 'Unlimited PTO', 'Remote-friendly', 'Professional development'],
    color: 'bg-neo-purple',
  },
  {
    id: '4',
    title: 'Motion Designer',
    department: 'Design',
    location: 'Los Angeles, CA',
    type: 'Contract',
    salary: '$70 - $100/hr',
    description: 'Create engaging motion graphics and animations for web and video projects. Bring static designs to life.',
    requirements: ['3+ years motion design experience', 'After Effects mastery', 'Lottie animation experience', 'Strong portfolio'],
    benefits: ['Flexible hours', 'Project-based work', 'Creative freedom', 'Portfolio exposure'],
    color: 'bg-neo-cyan',
  },
  {
    id: '5',
    title: 'UX Researcher',
    department: 'Research',
    location: 'Remote',
    type: 'Full-time',
    salary: '$80k - $115k',
    description: 'Plan and conduct user research studies. Translate findings into actionable design recommendations.',
    requirements: ['3+ years UX research experience', 'Experience with usability testing', 'Data analysis skills', 'Strong presentation skills'],
    benefits: ['Health, dental, vision', '401k matching', 'Unlimited PTO', 'Research tools budget', 'Remote-friendly'],
    color: 'bg-neo-success',
  },
  {
    id: '6',
    title: 'Project Manager',
    department: 'Operations',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$85k - $110k',
    description: 'Manage creative projects from kickoff to delivery. Ensure timelines, budgets, and quality standards are met.',
    requirements: ['4+ years project management', 'Agile/Scrum certification', 'Experience with creative teams', 'Strong organizational skills'],
    benefits: ['Health, dental, vision', '401k matching', 'Unlimited PTO', 'Team events', 'Professional development'],
    color: 'bg-neo-danger',
  },
];

const perks = [
  'Unlimited PTO',
  'Remote-first culture',
  'Health & wellness stipend',
  'Learning budget',
  'Home office setup',
  'Team retreats',
  'Parental leave',
  'Stock options',
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [filterDept, setFilterDept] = useState<string | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applied, setApplied] = useState(false);

  const departments = [...new Set(jobs.map(j => j.department))];
  const filteredJobs = filterDept ? jobs.filter(j => j.department === filterDept) : jobs;
  const activeJob = jobs.find(j => j.id === selectedJob);

  return (
    <div>
      <SEO
        title="Careers - Join Our Creative Team"
        description="Join NOVA Digital and work on exciting projects with a talented team. View open positions in design, development, and strategy."
        keywords={['design jobs', 'creative careers', 'web developer jobs', 'UX designer jobs', 'remote jobs']}
      />

      {/* Hero */}
      <section className="bg-neo-success text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Join Us</NeoBadge>
            <h1 className="neo-title mb-6">Careers at NOVA</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Build something meaningful with a team that values creativity, growth, and work-life balance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">Perks</NeoBadge>
            <h2 className="neo-subtitle">Why Work Here?</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {perks.map((perk, index) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <NeoCard className="p-4 text-center">
                  <CheckCircle className="w-6 h-6 text-neo-success mx-auto mb-2" />
                  <p className="text-sm font-bold">{perk}</p>
                </NeoCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <NeoBadge className="mb-4">Open Positions</NeoBadge>
            <h2 className="neo-subtitle mb-4">Current Opportunities</h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterDept(null)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                  !filterDept ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                }`}
              >
                All
              </button>
              {departments.map(dept => (
                <button
                  key={dept}
                  onClick={() => setFilterDept(dept === filterDept ? null : dept)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                    filterDept === dept ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className="neo-card p-6 cursor-pointer"
                  onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${job.color} neo-border flex items-center justify-center shrink-0`}>
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-neo-black/60 mt-1">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.type}</span>
                          <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.salary}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <NeoBadge variant="info">{job.department}</NeoBadge>
                      <ChevronDown className={`w-5 h-5 transition-transform ${selectedJob === job.id ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {selectedJob === job.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t-2 border-neo-black/10">
                          <p className="text-neo-black/80 mb-6">{job.description}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                              <h4 className="font-bold mb-3 text-sm uppercase tracking-wider">Requirements</h4>
                              <ul className="space-y-2">
                                {job.requirements.map(req => (
                                  <li key={req} className="text-sm flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-neo-orange shrink-0 mt-0.5" />
                                    {req}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-bold mb-3 text-sm uppercase tracking-wider">Benefits</h4>
                              <ul className="space-y-2">
                                {job.benefits.map(benefit => (
                                  <li key={benefit} className="text-sm flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-neo-success shrink-0 mt-0.5" />
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <NeoButton onClick={(e) => { e.stopPropagation(); setApplyModalOpen(true); }}>
                            Apply Now
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </NeoButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      <NeoModal isOpen={applyModalOpen} onClose={() => setApplyModalOpen(false)} title="Apply for Position">
        {applied ? (
          <motion.div className="text-center py-8" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
            <CheckCircle className="w-16 h-16 text-neo-success mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Application Submitted!</h3>
            <p className="text-neo-black/70">We'll review your application and get back to you soon.</p>
          </motion.div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setApplied(true); }} className="space-y-4">
            <NeoInput label="Full Name" required />
            <NeoInput label="Email" type="email" required />
            <NeoInput label="Portfolio URL" />
            <NeoInput label="LinkedIn Profile" />
            <div>
              <label className="block mb-2 text-sm font-bold uppercase tracking-wider">Cover Letter</label>
              <textarea className="neo-input resize-y min-h-[120px]" placeholder="Tell us why you'd be a great fit..." required />
            </div>
            <div className="neo-card p-4 bg-neo-bg">
              <p className="text-xs text-neo-black/60">Applying for: <span className="font-bold">{activeJob?.title}</span></p>
            </div>
            <NeoButton type="submit" className="w-full">Submit Application</NeoButton>
          </form>
        )}
      </NeoModal>
    </div>
  );
}
