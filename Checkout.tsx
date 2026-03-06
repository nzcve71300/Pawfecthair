import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Shield, Truck, CreditCard, Check, Star } from 'lucide-react';
import { getConfig, SA_PROVINCES, formatPrice, calculateShipping, calculateDeliveryDate, type Order } from '../lib/supabase';

interface CheckoutForm {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  street: string;
  apartment: string;
  city: string;
  province: string;
  postalCode: string;
}

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedBundle = (location.state?.bundle as 'starter' | 'duo' | 'family') || 'duo';
  
  const [form, setForm] = useState<CheckoutForm>({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    street: '',
    apartment: '',
    city: '',
    province: '',
    postalCode: ''
  });
  
  const [errors, setErrors] = useState<Partial<CheckoutForm>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const config = getConfig();
  const bundle = config.bundles[selectedBundle];
  const shipping = calculateShipping(bundle.price);
  const total = bundle.price + shipping;
  const deliveryDate = calculateDeliveryDate();

  const validateStep1 = () => {
    const newErrors: Partial<CheckoutForm> = {};
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.phone || form.phone.length < 10) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Partial<CheckoutForm> = {};
    if (!form.firstName) newErrors.firstName = 'First name is required';
    if (!form.lastName) newErrors.lastName = 'Last name is required';
    if (!form.street) newErrors.street = 'Street address is required';
    if (!form.city) newErrors.city = 'City is required';
    if (!form.province) newErrors.province = 'Please select a province';
    if (!form.postalCode || form.postalCode.length < 4) {
      newErrors.postalCode = 'Please enter a valid postal code';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/');
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const order: Order = {
      email: form.email,
      phone: form.phone,
      first_name: form.firstName,
      last_name: form.lastName,
      street: form.street,
      apartment: form.apartment,
      city: form.city,
      province: form.province,
      postal_code: form.postalCode,
      bundle_type: selectedBundle,
      quantity: 1,
      total_amount: total,
      shipping_cost: shipping,
      status: 'pending'
    };
    
    // Store in localStorage for demo
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = { ...order, id: `ORD-${Date.now()}`, created_at: new Date().toISOString() };
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    setOrderNumber(newOrder.id);
    setOrderComplete(true);
    setIsSubmitting(false);
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#F6F3EE] flex items-center justify-center p-4">
        <div className="card max-w-lg w-full p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-extrabold text-[#2B1E1A] mb-4">
            Order Confirmed!
          </h1>
          
          <p className="text-[#7A6B63] mb-6">
            Thank you for your order. We have sent a confirmation email to <strong>{form.email}</strong>
          </p>
          
          <div className="bg-[#F9F7F4] rounded-xl p-4 mb-6">
            <p className="text-sm text-[#7A6B63]">Order Number</p>
            <p className="text-xl font-bold text-[#2B1E1A]">{orderNumber}</p>
          </div>
          
          <div className="shipping-indicator justify-center mb-6">
            <div className="shipping-dot" />
            <span>Estimated delivery: <strong>{deliveryDate}</strong></span>
          </div>
          
          <button
            onClick={() => navigate('/')}
            className="btn-primary w-full"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F3EE]">
      {/* Header */}
      <header className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-[#7A6B63] hover:text-[#2B1E1A] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            
            <a href="/" className="font-bold text-xl text-[#2B1E1A]">
              PetGlove Pro
            </a>
            
            <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
              <Lock className="w-4 h-4" />
              <span className="hidden sm:inline">Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#D95A45]' : 'text-[#7A6B63]'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= 1 ? 'bg-[#D95A45] text-white' : 'bg-[#E5E0D8] text-[#7A6B63]'
              }`}>
                1
              </div>
              <span className="hidden sm:inline font-medium">Contact</span>
            </div>
            
            <div className="flex-1 h-px bg-[#E5E0D8] mx-4" />
            
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#D95A45]' : 'text-[#7A6B63]'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= 2 ? 'bg-[#D95A45] text-white' : 'bg-[#E5E0D8] text-[#7A6B63]'
              }`}>
                2
              </div>
              <span className="hidden sm:inline font-medium">Shipping</span>
            </div>
            
            <div className="flex-1 h-px bg-[#E5E0D8] mx-4" />
            
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-[#D95A45]' : 'text-[#7A6B63]'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= 3 ? 'bg-[#D95A45] text-white' : 'bg-[#E5E0D8] text-[#7A6B63]'
              }`}>
                3
              </div>
              <span className="hidden sm:inline font-medium">Payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Form */}
          <div>
            {step === 1 && (
              <div className="card p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-[#2B1E1A] mb-6">Contact Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Email Address <span className="text-[#D95A45]">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Phone Number <span className="text-[#D95A45]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`form-input ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="+27 71 234 5678"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
                
                <button
                  onClick={handleNext}
                  className="btn-primary w-full mt-6"
                >
                  Continue to Shipping
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-[#2B1E1A] mb-6">Shipping Address</h2>
                
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                        First Name <span className="text-[#D95A45]">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className={`form-input ${errors.firstName ? 'border-red-500' : ''}`}
                        placeholder="John"
                      />
                      {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                        Last Name <span className="text-[#D95A45]">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className={`form-input ${errors.lastName ? 'border-red-500' : ''}`}
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Street Address <span className="text-[#D95A45]">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.street}
                      onChange={(e) => setForm({ ...form, street: e.target.value })}
                      className={`form-input ${errors.street ? 'border-red-500' : ''}`}
                      placeholder="123 Main Street"
                    />
                    {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Apartment, Suite, etc. (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.apartment}
                      onChange={(e) => setForm({ ...form, apartment: e.target.value })}
                      className="form-input"
                      placeholder="Apt 4B"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      City <span className="text-[#D95A45]">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={`form-input ${errors.city ? 'border-red-500' : ''}`}
                      placeholder="Johannesburg"
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Province <span className="text-[#D95A45]">*</span>
                    </label>
                    <select
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className={`form-input ${errors.province ? 'border-red-500' : ''}`}
                    >
                      <option value="">Select a province</option>
                      {SA_PROVINCES.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </select>
                    {errors.province && <p className="text-red-500 text-sm mt-1">{errors.province}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                      Postal Code <span className="text-[#D95A45]">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      className={`form-input ${errors.postalCode ? 'border-red-500' : ''}`}
                      placeholder="2000"
                    />
                    {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mt-6">
                  <button
                    onClick={handleBack}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="btn-primary flex-1"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-[#2B1E1A] mb-6">Payment</h2>
                
                {/* Payment Methods */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-4 p-4 border-2 border-[#D95A45] rounded-xl bg-[#D95A45]/5">
                    <div className="w-12 h-12 rounded-full bg-[#D95A45] flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#2B1E1A]">Pay with Yoco</p>
                      <p className="text-sm text-[#7A6B63]">Secure card payment</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-6 bg-[#1A1F71] rounded flex items-center justify-center">
                        <span className="text-white text-[8px] font-bold">VISA</span>
                      </div>
                      <div className="w-10 h-6 bg-[#EB001B] rounded flex items-center justify-center">
                        <span className="text-white text-[8px] font-bold">MC</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Security Badges */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
                    <Lock className="w-4 h-4" />
                    <span>SSL Secure</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
                    <Shield className="w-4 h-4" />
                    <span>256-bit Encryption</span>
                  </div>
                </div>
                
                <p className="text-center text-sm text-[#7A6B63] mb-6">
                  Your payment is secure with <strong>Yoco</strong>
                </p>
                
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleBack}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="btn-primary flex-1"
                  >
                    {isSubmitting ? 'Processing...' : `Pay ${formatPrice(total)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-[#2B1E1A] mb-4">Order Summary</h3>
              
              {/* Product */}
              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E0D8]">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F6F3EE]">
                  <img 
                    src={config.images.product3Pack} 
                    alt={bundle.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#2B1E1A]">{bundle.name}</p>
                  <p className="text-sm text-[#7A6B63]">{bundle.description}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#F5A623] text-[#F5A623]" />
                    ))}
                  </div>
                </div>
                <p className="font-bold text-[#2B1E1A]">{formatPrice(bundle.price)}</p>
              </div>
              
              {/* Totals */}
              <div className="space-y-3 py-4 border-b border-[#E5E0D8]">
                <div className="flex items-center justify-between">
                  <span className="text-[#7A6B63]">Subtotal</span>
                  <span className="font-medium">{formatPrice(bundle.price)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#7A6B63]">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#7A6B63]">Tax</span>
                  <span className="font-medium">Included</span>
                </div>
              </div>
              
              {/* Total */}
              <div className="flex items-center justify-between py-4">
                <span className="font-bold text-[#2B1E1A]">Total</span>
                <span className="price-current text-3xl">{formatPrice(total)}</span>
              </div>
              
              {/* Shipping Info */}
              <div className="shipping-indicator justify-center">
                <div className="shipping-dot" />
                <span>Get it by <strong>{deliveryDate}</strong></span>
              </div>
              
              {/* Trust Badges */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <div className="trust-badge">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>30-Day Guarantee</span>
                </div>
                <div className="trust-badge">
                  <Truck className="w-4 h-4 text-[#D95A45]" />
                  <span>Free Shipping Over {formatPrice(config.shipping.freeThreshold)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}