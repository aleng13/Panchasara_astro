import { useState } from 'react';
import { motion } from 'framer-motion';

export default function VendorApplyForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    bakeryName: '',
    phone: '',
    email: '',
    city: '',
    pincode: '',
    productTypes: '',
    weeklyCapacity: '',
    agreedToTerms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    // Handle checkbox separately
    const isCheckbox = type === 'checkbox';
    const checked = isCheckbox ? (e.target as HTMLInputElement).checked : undefined;

    setFormData(prev => ({
      ...prev,
      [name]: isCheckbox ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToTerms) {
      setError('You must agree to the terms and conditions to apply.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    console.log('Submitting Application:', formData);

    // --- MOCK API CALL ---
    // In a real app, you would send this data to your backend API here.
    // For now, we'll simulate a network delay.
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);

    // Redirect to a 'thank you' page on successful submission
    window.location.href = '/application-received';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-3xl p-8 my-16 space-y-8 bg-white shadow-2xl rounded-2xl"
    >
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold">Become a Panchasara Vendor</h1>
        <p className="mt-2 text-gray-600">Fill out the details below. We're excited to have you!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Basic Info */}
        <div className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" required className="form-input" />
            <input name="bakeryName" value={formData.bakeryName} onChange={handleChange} placeholder="Bakery / Brand Name" required className="form-input" />
            <input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required className="form-input" />
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email ID" required className="form-input" />
          </div>
        </div>

        {/* Section 2: Business Details */}
        <div className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold mb-4">Business Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="city" value={formData.city} onChange={handleChange} placeholder="City (e.g., Kochi)" required className="form-input" />
            <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" required className="form-input" />
          </div>
          <div className="mt-6">
            <textarea name="productTypes" value={formData.productTypes} onChange={handleChange} placeholder="What type of products do you sell? (e.g., Cakes, Pastries, Cookies)" required className="form-input h-24" />
          </div>
           <div className="mt-6">
             <label htmlFor="weeklyCapacity" className="block text-sm font-medium text-gray-700">Average Order Capacity per Week</label>
            <input id="weeklyCapacity" name="weeklyCapacity" type="number" value={formData.weeklyCapacity} onChange={handleChange} placeholder="e.g., 20" required className="form-input mt-1" />
          </div>
        </div>
        
        {/* Section 3: Agreement */}
        <div>
          <div className="flex items-start">
            <input 
              id="agreedToTerms"
              name="agreedToTerms"
              type="checkbox"
              checked={formData.agreedToTerms}
              onChange={handleChange}
              className="h-4 w-4 mt-1 rounded border-gray-300 accent-[hsl(18,65%,58%)]" 
            />
            <div className="ml-3 text-sm">
              <label htmlFor="agreedToTerms" className="font-medium text-gray-700">
                I agree to Panchasara’s <a href="/vendor-terms" className="text-[hsl(18,65%,58%)] hover:underline" target="_blank">Vendor Terms & Conditions</a>
              </label>
            </div>
          </div>
          {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        </div>

        {/* Submission Button */}
        <div>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-[hsl(18,65%,58%)] hover:bg-[hsl(18,65%,65%)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[hsl(18,65%,58%)] disabled:bg-gray-400 transition-all duration-300"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application for Review'}
          </button>
        </div>
      </form>
    </motion.div>
  );
}

// Add this to your global.css to style the form inputs consistently
/*
  @layer components {
    .form-input {
      @apply w-full p-3 border border-gray-300 rounded-lg placeholder:font-light focus:outline-none focus:ring-2 focus:ring-[hsl(18,65%,58%)] focus:border-transparent transition-all duration-300;
    }
  }
*/