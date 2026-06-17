import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Contact message submitted:', data);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 pb-20">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase mb-2 block">Connect With Us</span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-[#2B2B2B]">Get in Touch</h1>
          <p className="text-[#5C4033] mt-4 max-w-lg mx-auto">
            Whether you have a question about our services, pricing, or availability, our concierge team is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information & Hours */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="space-y-12"
          >
            <div>
              <h3 className="font-headline-md text-3xl text-[#2B2B2B] mb-6">Visit Our Sanctuary</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-[#C9A227] text-2xl">location_on</span>
                  <div>
                    <h4 className="font-label-md text-[#2B2B2B] mb-1">Aura Beauty Salon</h4>
                    <p className="text-[#5C4033]">123 Serenity Blvd<br />Restoration District, NY 10001</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-[#C9A227] text-2xl">call</span>
                  <div>
                    <h4 className="font-label-md text-[#2B2B2B] mb-1">Phone</h4>
                    <p className="text-[#5C4033]">+1 (555) 287-2227</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-[#C9A227] text-2xl">mail</span>
                  <div>
                    <h4 className="font-label-md text-[#2B2B2B] mb-1">Email</h4>
                    <p className="text-[#5C4033]">hello@aurasalon.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-headline-md text-3xl text-[#2B2B2B] mb-6">Business Hours</h3>
              <div className="bg-white p-6 rounded-[16px] border border-[#EADBC8] shadow-sm">
                <ul className="space-y-3">
                  <li className="flex justify-between border-b border-dotted border-[#C9A227]/30 pb-2">
                    <span className="text-[#5C4033] font-label-md">Monday - Friday</span>
                    <span className="text-[#2B2B2B]">9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between border-b border-dotted border-[#C9A227]/30 pb-2">
                    <span className="text-[#5C4033] font-label-md">Saturday</span>
                    <span className="text-[#2B2B2B]">10:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between pt-1">
                    <span className="text-[#5C4033] font-label-md">Sunday</span>
                    <span className="text-[#C9A227]">Closed</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-headline-md text-3xl text-[#2B2B2B] mb-6">Social</h3>
              <div className="flex gap-4">
                {['instagram', 'facebook', 'twitter'].map((social) => (
                  <a key={social} href="#" className="w-12 h-12 rounded-full border border-[#C9A227]/30 flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined">{social === 'twitter' ? 'alternate_email' : 'share'}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-white rounded-[24px] shadow-xl p-8 md:p-10 border border-[#EADBC8]"
          >
            {isSubmitSuccessful ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#C9A227]/20 text-[#C9A227] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-4xl">mark_email_read</span>
                </div>
                <h3 className="font-headline-md text-2xl text-[#2B2B2B] mb-2">Message Sent</h3>
                <p className="text-[#5C4033]">
                  Thank you for contacting us. Our team will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <h3 className="font-headline-sm text-2xl text-[#2B2B2B] mb-6">Send a Message</h3>
                
                <div>
                  <label className="block text-sm font-label-md text-[#5C4033] mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    {...register('name')}
                    className={`w-full bg-[#FAF7F0] border ${errors.name ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227]`}
                    placeholder="Jane Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-label-md text-[#5C4033] mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    {...register('phone')}
                    className={`w-full bg-[#FAF7F0] border ${errors.phone ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227]`}
                    placeholder="+1 (555) 000-0000"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-label-md text-[#5C4033] mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    {...register('email')}
                    className={`w-full bg-[#FAF7F0] border ${errors.email ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227]`}
                    placeholder="jane@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-label-md text-[#5C4033] mb-2">Subject *</label>
                  <input 
                    type="text" 
                    {...register('subject')}
                    className={`w-full bg-[#FAF7F0] border ${errors.subject ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227]`}
                    placeholder="How can we help you?"
                  />
                  {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-label-md text-[#5C4033] mb-2">Message *</label>
                  <textarea 
                    {...register('message')}
                    rows={5}
                    className={`w-full bg-[#FAF7F0] border ${errors.message ? 'border-red-500' : 'border-[#EADBC8]'} text-[#2B2B2B] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#C9A227] resize-none`}
                    placeholder="Write your message here..."
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-10 py-4 rounded-full font-label-md font-semibold hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-20 w-full h-[400px] bg-gray-200 grayscale relative">
        <iframe 
          src="https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
        <div className="absolute inset-0 bg-[#C9A227]/10 pointer-events-none mix-blend-multiply"></div>
      </div>
    </div>
  );
};

export default Contact;
