import React from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';

const Home: React.FC = () => {
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-[#FAF7F0] overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" src="/images/Salon Hero Banner.png" alt="Aura Beauty Salon Hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2B2B2B]/60 via-[#2B2B2B]/40 to-[#FAF7F0]"></div>
        </div>
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-headline-md text-display-lg-mobile md:text-display-lg text-white mb-6 drop-shadow-xl">
            Transform Your Beauty, Elevate Your Confidence
          </h1>
          <p className="text-[#EADBC8] text-body-lg mb-10 max-w-2xl mx-auto drop-shadow-md">
            Experience the pinnacle of luxury aesthetic care in a sanctuary designed for your complete restoration.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/booking" className="bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-10 py-4 rounded-full font-label-md text-label-md hover:shadow-2xl transition-all scale-100 hover:scale-105 active:scale-95 font-semibold">
              Book Appointment
            </Link>
            <Link to="/services" className="border border-[#C9A227] text-[#C9A227] bg-[#2B2B2B]/30 backdrop-blur-sm px-10 py-4 rounded-full font-label-md text-label-md hover:bg-[#C9A227]/10 transition-all inline-block font-semibold">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-section-padding px-gutter max-w-container-max mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <span className="text-[#C9A227] font-label-md text-label-md tracking-widest uppercase">The Art of Aura</span>
          <h2 className="font-headline-md text-headline-md text-[#2B2B2B] mt-4">Premium Services</h2>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Service 1: Hair Styling */}
          <motion.div variants={fadeInUp} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[16px] aspect-[4/5] mb-6 hover-zoom transition-transform duration-500 shadow-lg">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="/images/magnific__three-female-models-showing-varied-haircut-angles-__96972.png" alt="Hair Styling" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/80 to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-headline-sm text-headline-sm text-white mb-1">Hair Styling</h3>
                <p className="text-[#EADBC8] font-body-md text-sm">Precision cuts & editorial styling</p>
              </div>
            </div>
          </motion.div>

          {/* Service 2: Hair Coloring */}
          <motion.div variants={fadeInUp} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[16px] aspect-[4/5] mb-6 hover-zoom transition-transform duration-500 shadow-lg">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="/images/magnific__hair-coloring-3-images-sleek-long-straight-hair-ri__96975.png" alt="Hair Coloring" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/80 to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-headline-sm text-headline-sm text-white mb-1">Hair Coloring</h3>
                <p className="text-[#EADBC8] font-body-md text-sm">Signature balayage & treatments</p>
              </div>
            </div>
          </motion.div>

          {/* Service 3: Bridal Makeup */}
          <motion.div variants={fadeInUp} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-[16px] aspect-[4/5] mb-6 hover-zoom transition-transform duration-500 shadow-lg">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96976.png" alt="Bridal Makeup" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/80 to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-headline-sm text-headline-sm text-white mb-1">Bridal Makeup</h3>
                <p className="text-[#EADBC8] font-body-md text-sm">Ethereal beauty for your big day</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <div className="mt-12 text-center">
          <Link to="/services" className="text-[#5C4033] font-label-md hover:text-[#C9A227] border-b border-[#5C4033] hover:border-[#C9A227] transition-colors pb-1">
            View All Services
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-section-padding">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className="relative aspect-square md:aspect-[4/5] rounded-[16px] overflow-hidden shadow-2xl">
              <img className="w-full h-full object-cover" src="/images/magnific__spa-wellness-treatment-room-with-massage-table-sce__96981.png" alt="Salon Interior" />
              <div className="absolute inset-0 border-[16px] border-[#FAF7F0]/20 pointer-events-none rounded-[16px]"></div>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-6"
          >
            <span className="text-[#C9A227] font-label-md text-label-md tracking-widest uppercase">The Aura Story</span>
            <h2 className="font-headline-md text-headline-md text-[#2B2B2B]">A Sanctuary for Your Senses</h2>
            <p className="text-[#5C4033] text-body-md leading-relaxed">
              Founded on the belief that beauty is an expression of inner harmony, Aura Beauty Salon blends advanced aesthetic techniques with holistic wellness. Our master artisans are dedicated to curating an experience that not only transforms your look but restores your spirit.
            </p>
            <p className="text-[#5C4033] text-body-md leading-relaxed">
              Step into a space where time slows down, and every detail is designed for your ultimate comfort and luxury.
            </p>
            <div className="pt-4">
              <Link to="/about" className="inline-flex items-center gap-2 text-[#C9A227] font-label-md hover:gap-4 transition-all">
                Discover Our Heritage
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-section-padding px-gutter bg-[#FAF7F0]">
        <div className="max-w-container-max mx-auto">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div>
              <span className="text-[#C9A227] font-label-md text-label-md tracking-widest uppercase">Portfolio</span>
              <h2 className="font-headline-md text-headline-md text-[#2B2B2B] mt-4">Masterpieces by Aura</h2>
            </div>
            <Link to="/gallery" className="bg-[#2B2B2B] text-white px-8 py-3 rounded-full font-label-md hover:bg-[#5C4033] transition-colors">
              View Full Gallery
            </Link>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              "/images/magnific__bridal-makeup-closeup-soft-smoky-taupe-eyes-define__96979.png",
              "/images/magnific__hair-coloring-3-images-shoulderlength-curls-sunkis__96973.png",
              "/images/magnific__three-models-showcasing-braided-and-updo-styles-in__96971.png",
              "/images/magnific__spa-wellness-relaxation-lounge-with-plush-loungers__96980.png"
            ].map((src, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="relative aspect-square overflow-hidden rounded-[16px] group cursor-pointer shadow-md">
                <img src={src} alt="Gallery item" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#C9A227]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#EADBC8]/30 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-gutter text-center relative z-10">
          <span className="material-symbols-outlined text-[#C9A227] text-5xl mb-6">format_quote</span>
          <motion.h3 
            className="font-headline-md text-[28px] md:text-[36px] text-[#2B2B2B] leading-tight italic mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            "The most luxurious salon experience I've ever had. The attention to detail, the serene atmosphere, and the incredibly talented artists make Aura an absolute gem."
          </motion.h3>
          <div className="flex flex-col items-center">
            <span className="font-label-md text-[#5C4033] tracking-widest uppercase mb-1">Eleanor Vance</span>
            <span className="text-[#C9A227] text-sm">Verified Client</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-gutter bg-[#2B2B2B] text-white text-center relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <motion.div 
          className="max-w-3xl mx-auto relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="font-display-lg text-4xl md:text-5xl text-[#C9A227] mb-6">Discover Your Aura</h2>
          <p className="text-[#EADBC8] text-body-lg mb-10 max-w-xl mx-auto">
            Book your consultation today and let our master artists reveal your most radiant self.
          </p>
          <Link to="/booking" className="bg-gradient-to-r from-[#C9A227] to-[#EADBC8] text-[#2B2B2B] px-12 py-5 rounded-full font-label-md text-label-md hover:shadow-xl transition-all scale-100 hover:scale-105 active:scale-95 inline-block font-bold">
            Reserve Your Appointment
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
