import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Award, Users, Briefcase, Star, Navigation } from 'lucide-react';
import SEO from '../components/SEO';
import { useGeoLocation } from '../hooks/useGeoLocation';
import NeoBadge from '../components/ui/NeoBadge';
import TiltCard from '../components/ui/TiltCard';
import { reviewsApi, galleryApi } from '../lib/supabase';
import type { Review, GalleryImage } from '../types';
import { formatDate } from '../lib/utils';

// Simple Google Maps component without API key
function SimpleMap() {
  return (
    <div className="w-full h-full min-h-[400px] bg-neo-bg neo-border relative overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555096471!2d-122.50764017948502!3d37.75780956920463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '400px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Business Location"
      />
    </div>
  );
}

function SortableGallery({ images }: { images: GalleryImage[] }) {
  const [items, setItems] = useState(images);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItem(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (draggedItem === targetId) return;

    const draggedIndex = items.findIndex(item => item.id === draggedItem);
    const targetIndex = items.findIndex(item => item.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newItems = [...items];
    const [removed] = newItems.splice(draggedIndex, 1);
    newItems.splice(targetIndex, 0, removed);
    setItems(newItems);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    galleryApi.updateOrder(items);
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {items.map((image, index) => (
        <motion.div
          key={image.id}
          draggable
          onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, image.id)}
          onDragOver={(e) => handleDragOver(e as unknown as React.DragEvent, image.id)}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          className={`cursor-move group ${draggedItem === image.id ? 'opacity-50' : ''}`}
        >
          <div className="neo-card overflow-hidden">
            <div className="relative overflow-hidden">
              <img
                src={image.url}
                alt={image.caption || 'Gallery image'}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                draggable={false}
              />
              <div className="absolute inset-0 bg-neo-black/0 group-hover:bg-neo-black/40 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center p-4">
                  <p className="font-bold">{image.caption}</p>
                  <p className="text-sm text-white/80">{image.category}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function About() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const { location, detectLocation, getDistanceFromSF, loading: geoLoading } = useGeoLocation();

  useEffect(() => {
    const fetchData = async () => {
      const [reviewsData, galleryData] = await Promise.all([
        reviewsApi.getAll(),
        galleryApi.getAll(),
      ]);
      setReviews(reviewsData);
      setGalleryImages(galleryData);
    };
    fetchData();
  }, []);

  const stats = [
    { icon: Briefcase, value: '150+', label: 'Projects Completed' },
    { icon: Users, value: '80+', label: 'Happy Clients' },
    { icon: Award, value: '25+', label: 'Awards Won' },
    { icon: Clock, value: '8+', label: 'Years Experience' },
  ];

  return (
    <div>
      <SEO
        title="About Us - Creative Digital Agency in San Francisco"
        description="Learn about NOVA Digital, our team, our mission, and why we are San Francisco's leading creative agency for brand identity, web design, and digital strategy."
        keywords={['about NOVA Digital', 'creative agency San Francisco', 'design team', 'digital agency team', 'brand experts']}
        location={{ name: 'NOVA Digital', address: '123 Creative Street', city: 'San Francisco', region: 'CA', country: 'US' }}
      />

      {/* Hero */}
      <section className="bg-neo-blue text-white py-32">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">About Us</NeoBadge>
            <h1 className="neo-title mb-6">We're NOVA Digital</h1>
            <p className="text-xl text-white/80 max-w-2xl leading-relaxed">
              A creative agency built on the belief that great design can transform businesses
              and create meaningful connections with audiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Geo Banner */}
      {location && (
        <motion.section
          className="py-4 bg-neo-orange text-white"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="neo-container mx-auto px-4 text-center">
            <p className="text-sm font-bold flex items-center justify-center gap-2">
              <Navigation className="w-4 h-4" />
              {getDistanceFromSF() !== null && getDistanceFromSF()! < 50
                ? `You're only ${getDistanceFromSF()} miles away! Visit our SF studio today.`
                : location.city
                  ? `Hello from ${location.city}! We work with clients worldwide from our San Francisco studio.`
                  : 'We work with clients worldwide from our San Francisco studio.'}
            </p>
          </div>
        </motion.section>
      )}
      {!location && !geoLoading && (
        <motion.section
          className="py-4 bg-neo-black text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="neo-container mx-auto px-4 text-center">
            <button
              onClick={detectLocation}
              className="text-sm font-bold flex items-center justify-center gap-2 mx-auto hover:text-neo-orange transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Share your location for personalized content
            </button>
          </div>
        </motion.section>
      )}

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard maxTilt={8}>
                  <div className="neo-card p-6 text-center">
                    <div className="w-12 h-12 bg-neo-orange neo-border flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-neo-black/60">{stat.label}</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Info */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <NeoBadge className="mb-4">Our Story</NeoBadge>
              <h2 className="neo-subtitle mb-6">Built for Creators, by Creators</h2>
              <div className="space-y-4 text-neo-black/70 leading-relaxed">
                <p>
                  Founded in 2016, NOVA Digital began with a simple mission: to make exceptional design
                  accessible to businesses of all sizes. What started as a small studio has grown into
                  a full-service creative agency with a global client base.
                </p>
                <p>
                  Our team brings together diverse perspectives from design, technology, and strategy.
                  We believe the best work emerges from collaboration, experimentation, and a deep
                  understanding of our clients' goals.
                </p>
                <p>
                  Every project we undertake is an opportunity to push creative boundaries while
                  delivering measurable business results. We're not just designers — we're problem
                  solvers, storytellers, and partners in your success.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="neo-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-neo-orange" />
                  Location
                </h3>
                <p className="text-neo-black/70">
                  123 Creative Street<br />
                  San Francisco, CA 94102<br />
                  United States
                </p>
              </div>

              <div className="neo-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-neo-orange" />
                  Phone
                </h3>
                <a href="tel:+14155551234" className="text-neo-black/70 hover:text-neo-orange transition-colors">
                  +1 (415) 555-1234
                </a>
              </div>

              <div className="neo-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-neo-orange" />
                  Email
                </h3>
                <a href="mailto:hello@novadigital.com" className="text-neo-black/70 hover:text-neo-orange transition-colors">
                  hello@novadigital.com
                </a>
              </div>

              <div className="neo-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-neo-orange" />
                  Business Hours
                </h3>
                <div className="text-neo-black/70 space-y-1">
                  <p>Monday – Friday: 9:00 AM – 6:00 PM</p>
                  <p>Saturday: 10:00 AM – 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <NeoBadge className="mb-4">Find Us</NeoBadge>
            <h2 className="neo-subtitle">Visit Our Studio</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SimpleMap />
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <NeoBadge className="mb-4">Studio</NeoBadge>
            <h2 className="neo-subtitle mb-4">Our Space</h2>
            <p className="text-neo-black/70">Drag and drop to rearrange the gallery.</p>
          </motion.div>
          <SortableGallery images={galleryImages} />
        </div>
      </section>

      {/* Reviews */}
      <section className="neo-section bg-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <NeoBadge className="mb-4">Testimonials</NeoBadge>
            <h2 className="neo-subtitle">What Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard maxTilt={5}>
                  <div className="neo-card p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < review.rating ? 'text-neo-warning fill-neo-warning' : 'text-neo-black/20'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-neo-black/80 mb-6 leading-relaxed">"{review.comment}"</p>
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.author}`}
                        alt={review.author}
                        className="w-12 h-12 rounded-full neo-border"
                      />
                      <div>
                        <p className="font-bold">{review.author}</p>
                        <p className="text-sm text-neo-black/50">{formatDate(review.created_at)}</p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
