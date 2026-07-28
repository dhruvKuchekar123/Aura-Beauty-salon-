import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryItem {
  id: number;
  src: string;
  category: string;
  title: string;
}

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Hair', 'Bridal', 'Spa', 'Nails', 'Interior'];

  const images: GalleryItem[] = [
    { id: 1, src: '/images/magnific__three-female-models-showing-varied-haircut-angles-__96972.png', category: 'Hair', title: 'Precision Angles & Cuts' },
    { id: 2, src: '/images/magnific__three-models-showcasing-braided-and-updo-styles-in__96971.png', category: 'Hair', title: 'Editorial Braids & Updos' },
    { id: 3, src: '/images/magnific__hair-coloring-3-images-sleek-long-straight-hair-ri__96975.png', category: 'Hair', title: 'Sleek Obsidian Glow' },
    { id: 4, src: '/images/magnific__-hair-coloring-3-images-__96974.png', category: 'Hair', title: 'Dimensional Balayage' },
    { id: 5, src: '/images/magnific__hair-coloring-3-images-shoulderlength-curls-sunkis__96973.png', category: 'Hair', title: 'Sunkissed Curls' },
    { id: 17, src: '/images/ChatGPT Image Jun 17, 2026, 01_00_21 PM.png', category: 'Hair', title: 'Modern Texture Styling' },
    { id: 18, src: '/images/ChatGPT Image Jun 17, 2026, 01_01_56 PM.png', category: 'Hair', title: 'Soft Wave Transformations' },
    
    { id: 6, src: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96976.png', category: 'Bridal', title: 'Champagne Shimmer Eyes' },
    { id: 7, src: '/images/magnific__bridal-makeup-closeup-shimmery-champagne-eyeshadow__96977.png', category: 'Bridal', title: 'Luminous Bridal Aura' },
    { id: 8, src: '/images/magnific__bridal-makeup-closeup-flawless-matte-foundation-so__96978.png', category: 'Bridal', title: 'Flawless Velvet Matte' },
    { id: 9, src: '/images/magnific__bridal-makeup-closeup-soft-smoky-taupe-eyes-define__96979.png', category: 'Bridal', title: 'Soft Smoky Taupe' },

    { id: 10, src: '/images/magnific__spa-wellness-treatment-room-with-massage-table-sce__96981.png', category: 'Spa', title: 'Serene Massage Suite' },
    { id: 11, src: '/images/magnific__spa-wellness-relaxation-lounge-with-plush-loungers__96980.png', category: 'Spa', title: 'Plush Wellness Lounge' },
    { id: 19, src: '/images/ChatGPT Image Jun 17, 2026, 01_07_06 PM.png', category: 'Spa', title: 'Aromatherapy Sanctuary' },

    { id: 12, src: '/images/ChatGPT Image Jun 17, 2026, 01_04_46 PM.png', category: 'Nails', title: 'Artistic Gel Couture' },
    { id: 13, src: '/images/ChatGPT Image Jun 17, 2026, 12_58_49 PM.png', category: 'Nails', title: 'Minimalist Nude Art' },
    { id: 14, src: '/images/ChatGPT Image Jun 17, 2026, 01_03_26 PM.png', category: 'Nails', title: 'Luxury Chrome Detail' },

    { id: 15, src: '/images/ChatGPT Image Jun 17, 2026, 12_56_13 PM.png', category: 'Interior', title: 'Marble Styling Station' },
    { id: 16, src: '/images/ChatGPT Image Jun 17, 2026, 12_58_20 PM.png', category: 'Interior', title: 'Gold Accent Vanity' },
    { id: 20, src: '/images/hero_background.png', category: 'Interior', title: 'Aura Main Salon Lounge' }
  ];

  const displayedCategories = activeFilter === 'All' 
    ? categories.filter(c => c !== 'All') 
    : [activeFilter];

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-28 pb-24">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase">The Aura Gallery</span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-[#2B2B2B] mt-3 mb-4">Our Masterpieces</h1>
          <p className="text-[#5C4033] max-w-2xl mx-auto text-body-md">
            Explore our curated portfolio of editorial transformations, artisanal care, and serene sanctuary spaces.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-14">
          {categories.map((category) => {
            const count = category === 'All' 
              ? images.length 
              : images.filter(img => img.category === category).length;
              
            const isActive = activeFilter === category;
            
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2.5 rounded-full font-label-md text-sm transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#C9A227] text-white shadow-md scale-105'
                    : 'bg-white text-[#5C4033] hover:bg-[#EADBC8]/30 border border-[#EADBC8]'
                }`}
              >
                <span>{category}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#FAF7F0] text-[#8C6D58]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Sections */}
        {displayedCategories.map((category) => {
          const categoryImages = images.filter(img => img.category === category);
          if (categoryImages.length === 0) return null;

          return (
            <div key={category} className="mb-16 last:mb-0">
              {activeFilter === 'All' && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-headline-md text-2xl md:text-3xl text-[#2B2B2B] font-semibold">{category}</h2>
                  <span className="text-sm font-label-md text-[#C9A227] bg-[#C9A227]/10 px-3 py-1 rounded-full">
                    {categoryImages.length} {categoryImages.length === 1 ? 'Work' : 'Works'}
                  </span>
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C9A227]/30 to-transparent"></div>
                </div>
              )}

              {/* Uniform Responsive Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categoryImages.map((img) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={img.id}
                    className="group relative rounded-[16px] overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-[#EADBC8]/40"
                    onClick={() => setSelectedImage(img.src)}
                  >
                    {/* Fixed aspect ratio for perfectly uniform dimensions */}
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/90 via-[#2B2B2B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                        <div className="flex justify-end">
                          <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-xl">zoom_in</span>
                          </span>
                        </div>
                        <div>
                          <span className="text-[#C9A227] text-xs font-label-md tracking-wider uppercase mb-1 block">
                            {img.category}
                          </span>
                          <h3 className="text-white font-headline-sm text-lg font-medium leading-snug">
                            {img.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Title Bar (Visible Always) */}
                    <div className="p-4 bg-white flex justify-between items-center border-t border-[#FAF7F0]">
                      <span className="text-[#2B2B2B] font-medium text-sm truncate pr-2">{img.title}</span>
                      <span className="text-xs text-[#C9A227] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#C9A227]/10 rounded-md">
                        {img.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#2B2B2B]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/80 hover:text-[#C9A227] transition-colors p-2 rounded-full bg-white/10 hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={selectedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-[85vh] object-contain rounded-[12px] shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
