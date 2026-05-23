import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight, Users } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import TiltCard from '../components/ui/TiltCard';
import { eventsApi } from '../lib/supabase';
import type { Event } from '../types';
import { formatDate } from '../lib/utils';

function getDaysUntil(date: string): number {
  const eventDate = new Date(date);
  const now = new Date();
  const diff = eventDate.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function Events() {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const data = await eventsApi.getAll();
      const now = new Date();
      setUpcomingEvents(data.filter(e => new Date(e.event_date) >= now));
      setPastEvents(data.filter(e => new Date(e.event_date) < now));
    };
    fetchEvents();
  }, []);

  return (
    <div>
      <SEO
        title="Events - Workshops, Meetups & Conferences"
        description="Join NOVA Digital for design workshops, creative meetups, and industry conferences. Connect with the creative community."
        keywords={['design workshops', 'creative meetups', 'design conferences', 'networking events']}
      />

      {/* Hero */}
      <section className="bg-neo-success text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Events</NeoBadge>
            <h1 className="neo-title mb-6">Join Us</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Workshops, meetups, and conferences where we share knowledge and connect with the community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <NeoBadge className="mb-4">Upcoming</NeoBadge>
            <h2 className="neo-subtitle">Events This Year</h2>
          </motion.div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-neo-black/60">No upcoming events scheduled. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingEvents.map((event, index) => {
                const daysUntil = getDaysUntil(event.event_date);
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <TiltCard maxTilt={5}>
                      <div className="neo-card overflow-hidden group">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                          <div className="relative overflow-hidden">
                            <img
                              src={event.image || '/placeholder.png'}
                              alt={event.title}
                              className="w-full h-full min-h-[250px] object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {daysUntil > 0 && (
                              <div className="absolute top-4 left-4 bg-neo-orange text-white px-4 py-2 neo-border">
                                <p className="text-xs font-bold uppercase">In {daysUntil} days</p>
                              </div>
                            )}
                          </div>
                          <div className="p-6 flex flex-col justify-between">
                            <div>
                              <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                              <p className="text-sm text-neo-black/70 mb-4">{event.description}</p>
                              <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm">
                                  <Calendar className="w-4 h-4 text-neo-orange" />
                                  <span>{formatDate(event.event_date)}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="w-4 h-4 text-neo-orange" />
                                  <span>{new Date(event.event_date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin className="w-4 h-4 text-neo-orange" />
                                  <span>{event.location}</span>
                                </div>
                                {event.capacity && (
                                  <div className="flex items-center gap-2 text-sm">
                                    <Users className="w-4 h-4 text-neo-orange" />
                                    <span>Capacity: {event.capacity}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <Link
                              to={`/events/${event.id}`}
                              className="neo-button text-center text-sm"
                            >
                              Learn More
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="neo-section bg-neo-bg">
          <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <NeoBadge className="mb-4">Archive</NeoBadge>
              <h2 className="neo-subtitle">Past Events</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="neo-card overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                    <img
                      src={event.image || '/placeholder.png'}
                      alt={event.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{event.title}</h3>
                      <p className="text-xs text-neo-black/60">{formatDate(event.event_date)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="neo-section bg-neo-black text-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="neo-subtitle mb-6">Want to Host an Event Together?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              We're always looking for partners to collaborate on workshops, conferences, and meetups.
            </p>
            <a href="mailto:events@novadigital.com" className="neo-button bg-neo-orange">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
