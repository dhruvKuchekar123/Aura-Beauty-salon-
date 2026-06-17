import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Hair Styling');

  const categories = [
    'Hair Styling', 'Hair Coloring', 'Bridal Makeup', 'Spa & Wellness', 'Nail Art'
  ];

  const allServices = {
    'Hair Styling': [
      { name: 'Precision Cut', price: '$85+', duration: '60 MIN', img: '/images/magnific__three-female-models-showing-varied-haircut-angles-__96972.png', desc: 'Custom tailored haircut designed to complement your facial structure and lifestyle.' },
      { name: 'Signature Blowout', price: '$65+', duration: '45 MIN', img: '/images/magnific__three-models-showcasing-braided-and-updo-styles-in__96971.png', desc: 'Voluminous, long-lasting blowout using premium thermal protection and styling products.' },
      { name: 'Event Styling', price: '$120+', duration: '90 MIN', img: '/images/ChatGPT Image Jun 17, 2026, 01_00_21 PM.png', desc: 'Intricate updos and elegant styling for your most important occasions.' }
    ],
    'Hair Coloring': [
      { name: 'Balayage Mastery', price: '$210+', duration: '180 MIN', img: '/images/magnific__hair-coloring-3-images-sleek-long-straight-hair-ri__96975.png', desc: 'Hand-painted highlights for a seamless, sun-kissed transition.' },
      { name: 'Color Correction', price: '$250+', duration: '240 MIN', img: '/images/magnific__-hair-coloring-3-images-__96974.png', desc: 'Expert color correction restoring your hair to its desired shade and health.' },
      { name: 'Root Touch Up', price: '$95+', duration: '90 MIN', img: '/images/magnific__hair-coloring-3-images-shoulderlength-curls-sunkis__96973.png', desc: 'Seamlessly blend your roots with your existing color.' }
    ],
    'Bridal Makeup': [
      { name: 'Bridal Trial', price: '$150', duration: '120 MIN', img: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96976.png', desc: 'A comprehensive consultation and trial run for your wedding day look.' },
      { name: 'Wedding Day Application', price: '$250', duration: '90 MIN', img: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96977.png', desc: 'Flawless, long-lasting luxury makeup application for the bride.' },
      { name: 'Bridal Party Makeup', price: '$120/pp', duration: '60 MIN', img: '/images/magnific__bridal-makeup-closeup-flawless-matte-foundation-so__96978.png', desc: 'Elegant makeup applications for bridesmaids and family members.' }
    ],
    'Spa & Wellness': [
      { name: 'Deep Serenity Massage', price: '$150+', duration: '90 MIN', img: '/images/magnific__spa-wellness-treatment-room-with-massage-table-sce__96981.png', desc: 'Full-body therapeutic massage to melt away tension and stress.' },
      { name: 'Aura Glow Facial', price: '$180+', duration: '75 MIN', img: '/images/magnific__spa-wellness-relaxation-lounge-with-plush-loungers__96980.png', desc: 'Our signature oxygenating treatment for revitalized, glowing skin.' },
      { name: 'Aromatherapy Wrap', price: '$130+', duration: '60 MIN', img: '/images/ChatGPT Image Jun 17, 2026, 01_07_06 PM.png', desc: 'Detoxifying body wrap infused with calming essential oils.' }
    ],
    'Nail Art': [
      { name: 'Luxe Manicure', price: '$65+', duration: '45 MIN', img: '/images/ChatGPT Image Jun 17, 2026, 01_04_46 PM.png', desc: 'Elevated nail ritual including sea salt soak and massage.' },
      { name: 'Gel Extensions', price: '$95+', duration: '90 MIN', img: '/images/ChatGPT Image Jun 17, 2026, 12_58_49 PM.png', desc: 'Durable, natural-looking gel extensions with flawless polish.' },
      { name: 'Custom Nail Artistry', price: '$35+', duration: '30 MIN', img: '/images/ChatGPT Image Jun 17, 2026, 01_03_26 PM.png', desc: 'Intricate, hand-painted designs tailored to your style.' }
    ]
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 pb-20">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <span className="text-[#C9A227] font-label-md text-label-md tracking-widest uppercase">Service Menu</span>
            <h1 className="font-display-lg text-4xl md:text-5xl text-[#2B2B2B] mt-4 mb-6">Curated Beauty Experiences</h1>
            <p className="text-[#5C4033] max-w-2xl mx-auto">
              Explore our comprehensive collection of aesthetic treatments, designed to harmonize your inner tranquility and outer radiance.
            </p>
          </motion.div>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-label-md transition-all ${
                activeCategory === cat 
                  ? 'bg-[#2B2B2B] text-[#C9A227] shadow-lg scale-105' 
                  : 'bg-white text-[#5C4033] hover:bg-[#EADBC8] border border-[#EADBC8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {allServices[activeCategory as keyof typeof allServices].map((service, idx) => (
              <div key={idx} className="bg-white rounded-[16px] overflow-hidden shadow-lg border border-[#EADBC8] group flex flex-col h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={service.img} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[#C9A227]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-4 border-b border-dotted border-[#C9A227] pb-2">
                    <h3 className="font-headline-sm text-xl text-[#2B2B2B]">{service.name}</h3>
                    <span className="font-label-md text-[#C9A227]">{service.price}</span>
                  </div>
                  <p className="text-[#5C4033] text-sm mb-6 flex-grow">{service.desc}</p>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-[#FAF7F0]">
                    <span className="flex items-center text-[#5C4033] font-label-md text-xs">
                      <span className="material-symbols-outlined text-[16px] mr-1">schedule</span>
                      {service.duration}
                    </span>
                    <Link to="/booking" className="text-[#2B2B2B] hover:text-[#C9A227] font-semibold text-sm transition-colors flex items-center gap-1">
                      Book Now <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Services;
