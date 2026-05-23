import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Clock, Users, Ticket, Mail } from 'lucide-react';
import NeoBadge from '../components/ui/NeoBadge';
import NeoInput from '../components/ui/NeoInput';
import NeoButton from '../components/ui/NeoButton';
import { eventsApi } from '../lib/supabase';
import type { Event } from '../types';
import { formatDate } from '../lib/utils';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      const data = await eventsApi.getById(id);
      setEvent(data);
    };
    fetchEvent();
    window.scrollTo(0, 0);
  }, [id]);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (rsvpEmail) {
      setRsvpSubmitted(true);
      setRsvpEmail('');
    }
  };

  if (!event) {
    return (
      <div className="neo-section">
        <div className="neo-container mx-auto px-4 text-center">
          <p className="text-lg text-neo-black/60">Event not found.</p>
          <Link to="/events" className="neo-button mt-4 inline-block">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const isPast = new Date(event.event_date) < new Date();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-neo-black text-white py-24">
        {event.image && (
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neo-black via-neo-black/80 to-transparent" />
          </div>
        )}
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Events
            </Link>

            <NeoBadge className={`mb-6 ${isPast ? 'bg-neo-black/50' : 'bg-neo-orange text-white border-white'}`}>
              {isPast ? 'Past Event' : 'Upcoming'}
            </NeoBadge>

            <h1 className="neo-title mb-6">{event.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-neo-orange" />
                <span>{formatDate(event.event_date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-neo-orange" />
                <span>{new Date(event.event_date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-neo-orange" />
                <span>{event.location}</span>
              </div>
              {event.capacity && (
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-neo-orange" />
                  <span>{event.capacity} spots</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="neo-subtitle mb-6">About This Event</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-neo-black/80 leading-relaxed text-lg">
                  {event.description}
                </p>
              </div>

              {event.image && (
                <div className="mt-8">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-96 object-cover neo-border"
                  />
                </div>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              {!isPast && (
                <div className="neo-card p-6 mb-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-neo-orange" />
                    RSVP
                  </h3>
                  {rsvpSubmitted ? (
                    <div className="bg-neo-success/20 neo-border p-4 text-center">
                      <p className="font-bold text-neo-success">You're on the list!</p>
                      <p className="text-sm mt-1">We'll send you more details soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleRsvp} className="space-y-4">
                      <NeoInput
                        type="email"
                        placeholder="your@email.com"
                        value={rsvpEmail}
                        onChange={(e) => setRsvpEmail(e.target.value)}
                        required
                      />
                      <NeoButton type="submit" className="w-full">
                        Reserve My Spot
                      </NeoButton>
                      {event.capacity && (
                        <p className="text-xs text-center text-neo-black/50">
                          Limited to {event.capacity} attendees
                        </p>
                      )}
                    </form>
                  )}
                </div>
              )}

              <div className="neo-card p-6 mb-6">
                <h3 className="font-bold mb-4">Event Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-neo-orange shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">Date</p>
                      <p className="text-sm text-neo-black/60">{formatDate(event.event_date)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-neo-orange shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">Time</p>
                      <p className="text-sm text-neo-black/60">
                        {new Date(event.event_date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-neo-orange shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">Location</p>
                      <p className="text-sm text-neo-black/60">{event.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="neo-card p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-neo-orange" />
                  Questions?
                </h3>
                <p className="text-sm text-neo-black/70 mb-4">
                  Reach out to us for more information about this event.
                </p>
                <a href="mailto:events@novadigital.com" className="neo-button-secondary w-full text-center block text-sm">
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
