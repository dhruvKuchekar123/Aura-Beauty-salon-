import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filters = ['All', 'Hair', 'Bridal', 'Spa', 'Nails', 'Interior'];

  const images = [
    { id: 1, src: '/images/magnific__three-female-models-showing-varied-haircut-angles-__96972.png', category: 'Hair', aspect: 'aspect-[3/4]' },
    { id: 2, src: '/images/magnific__three-models-showcasing-braided-and-updo-styles-in__96971.png', category: 'Hair', aspect: 'aspect-square' },
    { id: 3, src: '/images/magnific__hair-coloring-3-images-sleek-long-straight-hair-ri__96975.png', category: 'Hair', aspect: 'aspect-[4/3]' },
    { id: 4, src: '/images/magnific__-hair-coloring-3-images-__96974.png', category: 'Hair', aspect: 'aspect-[3/4]' },
    { id: 5, src: '/images/magnific__hair-coloring-3-images-shoulderlength-curls-sunkis__96973.png', category: 'Hair', aspect: 'aspect-square' },
    { id: 6, src: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96976.png', category: 'Bridal', aspect: 'aspect-[4/3]' },
    { id: 7, src: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96977.png', category: 'Bridal', aspect: 'aspect-[3/4]' },
    { id: 8, src: '/images/magnific__bridal-makeup-closeup-flawless-matte-foundation-so__96978.png', category: 'Bridal', aspect: 'aspect-square' },
    { id: 9, src: '/images/magnific__bridal-makeup-closeup-soft-smoky-taupe-eyes-define__96979.png', category: 'Bridal', aspect: 'aspect-[4/3]' },
    { id: 10, src: '/images/magnific__spa-wellness-treatment-room-with-massage-table-sce__96981.png', category: 'Spa', aspect: 'aspect-[3/4]' },
    { id: 11, src: '/images/magnific__spa-wellness-relaxation-lounge-with-plush-loungers__96980.png', category: 'Spa', aspect: 'aspect-square' },
    { id: 12, src: '/images/ChatGPT Image Jun 17, 2026, 01_04_46 PM.png', category: 'Nails', aspect: 'aspect-[4/3]' },
    { id: 13, src: '/images/ChatGPT Image Jun 17, 2026, 12_58_49 PM.png', category: 'Nails', aspect: 'aspect-[3/4]' },
    { id: 14, src: '/images/ChatGPT Image Jun 17, 2026, 01_03_26 PM.png', category: 'Nails', aspect: 'aspect-square' },
    { id: 15, src: '/images/ChatGPT Image Jun 17, 2026, 12_56_13 PM.png', category: 'Interior', aspect: 'aspect-[4/3]' },
    { id: 16, src: '/images/ChatGPT Image Jun 17, 2026, 12_58_20 PM.png', category: 'Interior', aspect: 'aspect-[3/4]' },
    { id: 17, src: '/images/ChatGPT Image Jun 17, 2026, 01_00_21 PM.png', category: 'Hair', aspect: 'aspect-square' },
    { id: 18, src: '/images/ChatGPT Image Jun 17, 2026, 01_01_56 PM.png', category: 'Hair', aspect: 'aspect-[4/3]' },
    { id: 19, src: '/images/ChatGPT Image Jun 17, 2026, 01_07_06 PM.png', category: 'Spa', aspect: 'aspect-[3/4]' },
    { id: 20, src: '/images/Salon Hero Banner.png', category: 'Interior', aspect: 'aspect-square' }
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 pb-20">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase">The Aura Gallery</span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-[#2B2B2B] mt-4 mb-6">Our Masterpieces</h1>
          <p className="text-[#5C4033] max-w-2xl mx-auto">
            Explore our portfolio of transformations and the serene environment that awaits you.
          </p>
        </div>

        {/* Grouped Gallery Sections */}
        {filters.filter(f => f !== 'All').map((category) => {
          const categoryImages = images.filter(img => img.category === category);
          if (categoryImages.length === 0) return null;
          
          return (
            <div key={category} className="mb-24">
              <div className="flex items-center gap-4 mb-10">
                <h2 className="font-headline-md text-3xl md:text-4xl text-[#C9A227]">{category}</h2>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C9A227]/40 to-transparent"></div>
              </div>
              
              <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {categoryImages.map((img) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5 }}
                    key={img.id}
                    className={`relative rounded-[16px] overflow-hidden break-inside-avoid shadow-sm hover:shadow-xl transition-all cursor-zoom-in group ${img.aspect}`}
                    onClick={() => setSelectedImage(img.src)}
                  >
                    <img src={img.src} alt={`Gallery item ${img.id}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-[#2B2B2B]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-4xl">zoom_in</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#2B2B2B]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-[#C9A227] transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <span className="material-symbols-outlined text-4xl">close</span>
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-[90vh] object-contain rounded-[8px] shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
