import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, CreditCard, Truck, Package, Shield } from 'lucide-react';
import KineticCelebration from '../components/KineticCelebration';
import NeoInput from '../components/ui/NeoInput';
import NeoButton from '../components/ui/NeoButton';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';

const steps = [
  { id: 'info', label: 'Information', icon: Package },
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'confirm', label: 'Confirm', icon: Check },
];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [celebrationTriggered, setCelebrationTriggered] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'US',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
  });

  if (items.length === 0 && !isComplete) {
    return (
      <div className="neo-section">
        <div className="neo-container mx-auto px-4 text-center">
          <Package className="w-16 h-16 text-neo-black/30 mx-auto mb-4" />
          <h2 className="neo-subtitle mb-4">Your cart is empty</h2>
          <p className="text-neo-black/60 mb-6">Add some products before checking out.</p>
          <button onClick={() => navigate('/store')} className="neo-button">
            Browse Store
          </button>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/store');
    }
  };

  const handleSubmit = () => {
    setIsComplete(true);
    setCelebrationTriggered(true);
    clearCart();
  };

  useEffect(() => {
    if (isComplete) {
      setCelebrationTriggered(true);
    }
  }, [isComplete]);

  if (isComplete) {
    return (
      <div className="neo-section min-h-[60vh] flex items-center">
        <KineticCelebration trigger={celebrationTriggered} />
        <div className="neo-container mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <div className="w-24 h-24 bg-neo-success neo-border flex items-center justify-center mx-auto mb-8">
              <Check className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <motion.h2
            className="neo-title mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Order Confirmed!
          </motion.h2>
          <motion.p
            className="text-neo-black/70 mb-8 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Thank you for your purchase! You'll receive a confirmation email shortly with your download links.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button onClick={() => navigate('/')} className="neo-button">
              Back to Home
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-neo-black text-white py-16">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="neo-title">Checkout</h1>
          </motion.div>
        </div>
      </section>

      {/* Progress */}
      <section className="py-6 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex flex-col items-center ${index <= currentStep ? 'text-neo-orange' : 'text-neo-black/30'}`}>
                  <div className={`w-10 h-10 flex items-center justify-center neo-border mb-1 transition-all ${
                    index <= currentStep ? 'bg-neo-orange text-white border-neo-orange' : 'bg-white'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider hidden sm:block">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 sm:w-20 h-1 mx-2 transition-all ${
                    index < currentStep ? 'bg-neo-orange' : 'bg-neo-black/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="neo-card p-6 sm:p-8"
                  >
                    <h2 className="text-xl font-bold mb-6">Contact Information</h2>
                    <div className="space-y-4">
                      <NeoInput
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <NeoInput
                          label="First Name"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          required
                        />
                        <NeoInput
                          label="Last Name"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="neo-card p-6 sm:p-8"
                  >
                    <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
                    <div className="space-y-4">
                      <NeoInput
                        label="Address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <NeoInput
                          label="City"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                        />
                        <NeoInput
                          label="ZIP Code"
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          required
                        />
                      </div>
                      <NeoInput
                        label="Country"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        required
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="neo-card p-6 sm:p-8"
                  >
                    <h2 className="text-xl font-bold mb-6">Payment Details</h2>
                    <div className="bg-neo-warning/20 neo-border p-4 mb-6">
                      <p className="text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        This is a demo checkout. No real payment will be processed.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <NeoInput
                        label="Card Number"
                        placeholder="4242 4242 4242 4242"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        required
                      />
                      <NeoInput
                        label="Name on Card"
                        value={formData.cardName}
                        onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <NeoInput
                          label="Expiry (MM/YY)"
                          placeholder="12/25"
                          value={formData.cardExpiry}
                          onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                          required
                        />
                        <NeoInput
                          label="CVC"
                          placeholder="123"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="confirm"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="neo-card p-6 sm:p-8"
                  >
                    <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                      {items.map(item => (
                        <div key={item.product.id} className="flex items-center gap-4 p-4 bg-neo-bg neo-border">
                          <img
                            src={item.product.image || '/placeholder.png'}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover neo-border"
                          />
                          <div className="flex-1">
                            <p className="font-bold">{item.product.name}</p>
                            <p className="text-sm text-neo-black/60">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold text-neo-orange">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="border-t-3 border-neo-black pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span>Subtotal</span>
                        <span>{formatPrice(totalPrice)}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span>Tax</span>
                        <span>{formatPrice(totalPrice * 0.1)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xl font-bold mt-4 pt-4 border-t-2 border-neo-black/10">
                        <span>Total</span>
                        <span className="text-neo-orange">{formatPrice(totalPrice * 1.1)}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-3 mt-6">
                <NeoButton variant="outline" onClick={handleBack} className="flex-1">
                  {currentStep === 0 ? 'Continue Shopping' : 'Back'}
                </NeoButton>
                {currentStep < steps.length - 1 ? (
                  <NeoButton onClick={handleNext} className="flex-1">
                    Continue
                  </NeoButton>
                ) : (
                  <NeoButton onClick={handleSubmit} className="flex-1">
                    <Check className="w-4 h-4 mr-2" />
                    Place Order
                  </NeoButton>
                )}
              </div>
            </div>

            {/* Order Sidebar */}
            <div className="lg:col-span-1">
              <div className="neo-card p-6 sticky top-24">
                <h3 className="font-bold mb-4">Your Order</h3>
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img
                        src={item.product.image || '/placeholder.png'}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover neo-border"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">{item.product.name}</p>
                        <p className="text-xs text-neo-black/60">x{item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-neo-black/10 pt-4">
                  <div className="flex items-center justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-neo-orange">{formatPrice(totalPrice)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
