import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  service: z.string().min(1, 'Please select a service'),
  stylist: z.string().min(1, 'Please select a stylist'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const Booking: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Booking submitted:', data);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 pb-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#EADBC8]/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C9A227]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-gutter relative z-10">
        <div className="text-center mb-12">
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase mb-2 block">Reservations</span>
          <h1 className="font-headline-md text-4xl md:text-5xl text-[#2B2B2B]">Book Your Experience</h1>
          <p className="text-[#5C4033] mt-4 max-w-lg mx-auto">
            Schedule your appointment below, or connect with our concierge directly via WhatsApp for personalized assistance.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="bg-white rounded-[24px] shadow-2xl p-8 md:p-12 border border-[#EADBC8]"
        >
          {isSubmitSuccessful ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[#C9A227]/20 text-[#C9A227] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h3 className="font-headline-md text-2xl text-[#2B2B2B] mb-2">Request Received</h3>
              <p className="text-[#5C4033]">
                Thank you for choosing Aura. Our concierge will contact you shortly to confirm your reservation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Personal Details */}
                <div className="space-y-6">
                  <h3 className="font-headline-sm text-xl text-[#2B2B2B] border-b border-[#EADBC8] pb-2">Guest Details</h3>
                  
                  <div>
                    <label className="block text-sm font-label-md text-[#5C4033] mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      {...register('name')}
                      className={`w-full bg-[#FAF7F0] border ${errors.name ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-label-md text-[#5C4033] mb-2">Phone Number *</label>
                    <input 
                      type="tel" 
                      {...register('phone')}
                      className={`w-full bg-[#FAF7F0] border ${errors.phone ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-label-md text-[#5C4033] mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      {...register('email')}
                      className={`w-full bg-[#FAF7F0] border ${errors.email ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                      placeholder="jane@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="space-y-6">
                  <h3 className="font-headline-sm text-xl text-[#2B2B2B] border-b border-[#EADBC8] pb-2">Appointment Details</h3>
                  
                  <div>
                    <label className="block text-sm font-label-md text-[#5C4033] mb-2">Service *</label>
                    <select 
                      {...register('service')}
                      className={`w-full bg-[#FAF7F0] border ${errors.service ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                    >
                      <option value="">Select a service</option>
                      <optgroup label="Hair Styling">
                        <option value="precision-cut">Precision Cut</option>
                        <option value="blowout">Signature Blowout</option>
                      </optgroup>
                      <optgroup label="Hair Coloring">
                        <option value="balayage">Balayage Mastery</option>
                        <option value="color-correction">Color Correction</option>
                      </optgroup>
                      <optgroup label="Spa & Wellness">
                        <option value="massage">Deep Serenity Massage</option>
                        <option value="facial">Aura Glow Facial</option>
                      </optgroup>
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-label-md text-[#5C4033] mb-2">Stylist/Artist *</label>
                    <select 
                      {...register('stylist')}
                      className={`w-full bg-[#FAF7F0] border ${errors.stylist ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                    >
                      <option value="">Select an artisan</option>
                      <option value="any">First Available Artisan</option>
                      <option value="isabella">Isabella Thorne (Master Stylist)</option>
                      <option value="marcus">Marcus Chen (Color Specialist)</option>
                      <option value="elena">Elena Rodriguez (Aesthetician)</option>
                    </select>
                    {errors.stylist && <p className="text-red-500 text-xs mt-1">{errors.stylist.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-label-md text-[#5C4033] mb-2">Date *</label>
                      <input 
                        type="date" 
                        {...register('date')}
                        className={`w-full bg-[#FAF7F0] border ${errors.date ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                      />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-label-md text-[#5C4033] mb-2">Time *</label>
                      <input 
                        type="time" 
                        {...register('time')}
                        className={`w-full bg-[#FAF7F0] border ${errors.time ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] transition-shadow`}
                      />
                      {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex flex-col md:flex-row gap-6 items-center justify-between border-t border-[#EADBC8]">
                <a 
                  href="https://wa.me/1234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#25D366] font-label-md hover:text-[#128C7E] transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                  </svg>
                  Prefer to book via WhatsApp?
                </a>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-10 py-4 rounded-full font-label-md font-semibold hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Processing...' : 'Request Reservation'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Booking;
