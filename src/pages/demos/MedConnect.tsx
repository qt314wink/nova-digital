import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Video, Stethoscope, Heart, Shield, ChevronRight, CheckCircle } from 'lucide-react';

export default function MedConnect() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingStep, setBookingStep] = useState<'select' | 'form' | 'confirm'>('select');
  const [formData, setFormData] = useState({ name: '', email: '', reason: '' });

  const doctors = [
    { name: 'Dr. Sarah Chen', specialty: 'Cardiology', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200', rating: 4.9, reviews: 312, available: true, color: '#FF6B35' },
    { name: 'Dr. Marcus Webb', specialty: 'General Practice', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200', rating: 4.8, reviews: 289, available: true, color: '#004E89' },
    { name: 'Dr. Elena Rodriguez', specialty: 'Dermatology', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200', rating: 4.9, reviews: 198, available: false, color: '#9D4EDD' },
  ];

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return { day: d.getDate(), weekday: d.toLocaleDateString('en-US', { weekday: 'short' }), month: d.toLocaleDateString('en-US', { month: 'short' }) };
  });

  const times = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'];

  const metrics = [
    { label: 'Active Patients', value: '12,847', icon: Heart, color: '#FF6B35' },
    { label: 'Available Doctors', value: '24/7', icon: Stethoscope, color: '#06D6A0' },
    { label: 'Avg Wait Time', value: '< 5 min', icon: Clock, color: '#00B4D8' },
    { label: 'HIPAA Compliant', value: '100%', icon: Shield, color: '#9D4EDD' },
  ];

  const handleBook = () => {
    if (bookingStep === 'select' && selectedDate !== null && selectedTime) {
      setBookingStep('form');
    } else if (bookingStep === 'form' && formData.name && formData.email) {
      setBookingStep('confirm');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f5ff] to-white text-[#1a1a2e]">
      <header className="flex items-center justify-between px-8 py-6 bg-white/80 backdrop-blur-xl border-b border-[#004E89]/10">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-xl border border-[#1a1a2e]/10 hover:bg-[#1a1a2e]/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#004E89] flex items-center justify-center"><Stethoscope className="w-5 h-5 text-white" /></div>
            <div><h1 className="font-bold text-lg">MedConnect</h1><p className="text-xs text-[#1a1a2e]/50">Healthcare Portal</p></div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-[#06D6A0]/10 text-[#06D6A0] text-xs font-bold flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#06D6A0] animate-pulse" /> Online
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12">
        {/* Hero */}
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#004E89]/10 text-[#004E89] text-sm font-bold mb-6">
            <Shield className="w-4 h-4" /> HIPAA Compliant & Secure
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Healthcare,<br /><span className="text-[#004E89]">Connected</span></h2>
          <p className="text-[#1a1a2e]/60 text-lg max-w-lg mx-auto">Book appointments, consult with specialists, and manage your health — all in one secure platform.</p>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="p-6 rounded-2xl bg-white border border-[#1a1a2e]/5 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,78,137,0.1)' }}
            >
              <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                <m.icon className="w-6 h-6" style={{ color: m.color }} />
              </div>
              <p className="text-2xl font-bold">{m.value}</p>
              <p className="text-[#1a1a2e]/50 text-sm">{m.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Booking Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Selection */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold mb-4">Select Provider</h3>
            {doctors.map((doc, i) => (
              <motion.div
                key={doc.name}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  i === 0 ? 'border-[#004E89] bg-[#004E89]/5' : 'border-transparent bg-white hover:border-[#1a1a2e]/10'
                }`}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <img src={doc.image} alt={doc.name} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold">{doc.name}</h4>
                    <p className="text-sm text-[#1a1a2e]/50">{doc.specialty}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-[#FFD166]">★</span>
                      <span className="text-sm font-bold">{doc.rating}</span>
                      <span className="text-xs text-[#1a1a2e]/40">({doc.reviews})</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-bold ${doc.available ? 'bg-[#06D6A0]/10 text-[#06D6A0]' : 'bg-[#1a1a2e]/5 text-[#1a1a2e]/40'}`}>
                    {doc.available ? 'Available' : 'Busy'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Booking Panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {bookingStep === 'select' && (
                <motion.div key="select" className="bg-white rounded-3xl p-8 border border-[#1a1a2e]/5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="text-xl font-bold mb-6">Book Appointment</h3>

                  {/* Date picker */}
                  <div className="mb-6">
                    <p className="text-sm font-bold text-[#1a1a2e]/60 mb-3">Select Date</p>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {dates.map((d, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(i)}
                          className={`flex flex-col items-center px-4 py-3 rounded-2xl border-2 transition-all min-w-[80px] ${
                            selectedDate === i ? 'border-[#004E89] bg-[#004E89] text-white' : 'border-[#1a1a2e]/10 hover:border-[#004E89]/30'
                          }`}
                        >
                          <span className="text-xs font-bold uppercase">{d.weekday}</span>
                          <span className="text-2xl font-bold">{d.day}</span>
                          <span className="text-xs">{d.month}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time picker */}
                  <div className="mb-6">
                    <p className="text-sm font-bold text-[#1a1a2e]/60 mb-3">Select Time</p>
                    <div className="grid grid-cols-3 gap-3">
                      {times.map((t) => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={`py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                            selectedTime === t ? 'border-[#004E89] bg-[#004E89] text-white' : 'border-[#1a1a2e]/10 hover:border-[#004E89]/30'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleBook}
                    disabled={selectedDate === null || !selectedTime}
                    className="w-full py-4 rounded-2xl bg-[#004E89] text-white font-bold text-lg hover:bg-[#003d70] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Continue <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {bookingStep === 'form' && (
                <motion.div key="form" className="bg-white rounded-3xl p-8 border border-[#1a1a2e]/5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="flex items-center gap-2 mb-6">
                    <button onClick={() => setBookingStep('select')} className="text-sm text-[#1a1a2e]/40 hover:text-[#004E89]">← Back</button>
                  </div>
                  <h3 className="text-xl font-bold mb-6">Patient Information</h3>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">Full Name</label>
                      <input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border-2 border-[#1a1a2e]/10 focus:border-[#004E89] focus:outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Email</label>
                      <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border-2 border-[#1a1a2e]/10 focus:border-[#004E89] focus:outline-none" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Reason for Visit</label>
                      <textarea value={formData.reason} onChange={e => setFormData({ ...formData, reason: e.target.value })} className="w-full px-4 py-3 rounded-xl border-2 border-[#1a1a2e]/10 focus:border-[#004E89] focus:outline-none resize-none h-24" placeholder="Brief description of symptoms..." />
                    </div>
                  </div>
                  <button onClick={handleBook} disabled={!formData.name || !formData.email} className="w-full py-4 rounded-2xl bg-[#004E89] text-white font-bold text-lg hover:bg-[#003d70] transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                    Confirm Booking
                  </button>
                </motion.div>
              )}

              {bookingStep === 'confirm' && (
                <motion.div key="confirm" className="bg-white rounded-3xl p-8 border border-[#1a1a2e]/5 text-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                    <div className="w-20 h-20 rounded-full bg-[#06D6A0]/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-[#06D6A0]" />
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2">Appointment Confirmed!</h3>
                  <p className="text-[#1a1a2e]/60 mb-8">Your appointment with Dr. Sarah Chen has been scheduled.</p>

                  <div className="bg-[#f0f5ff] rounded-2xl p-6 text-left max-w-sm mx-auto mb-8">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar className="w-5 h-5 text-[#004E89]" />
                      <span className="font-bold">{dates[selectedDate || 0]?.weekday}, {dates[selectedDate || 0]?.month} {dates[selectedDate || 0]?.day}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="w-5 h-5 text-[#004E89]" />
                      <span className="font-bold">{selectedTime}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <Video className="w-5 h-5 text-[#004E89]" />
                      <span className="font-bold">Video Consultation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-[#004E89]" />
                      <span className="text-sm">MedConnect Virtual Clinic</span>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button onClick={() => { setBookingStep('select'); setSelectedDate(null); setSelectedTime(null); setFormData({ name: '', email: '', reason: '' }); }} className="px-6 py-3 rounded-xl border-2 border-[#1a1a2e]/10 font-bold hover:bg-[#1a1a2e]/5 transition-all">
                      Book Another
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-[#004E89] text-white font-bold hover:bg-[#003d70] transition-all flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Add to Calendar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
