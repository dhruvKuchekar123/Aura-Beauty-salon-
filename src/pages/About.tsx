import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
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

  const team = [
    { name: "Isabella Thorne", role: "Master Stylist", experience: "12+ Years", img: "/images/ChatGPT Image Jun 17, 2026, 01_03_26 PM.png" },
    { name: "Marcus Chen", role: "Color Specialist", experience: "8+ Years", img: "/images/ChatGPT Image Jun 17, 2026, 01_04_46 PM.png" },
    { name: "Elena Rodriguez", role: "Aesthetician", experience: "10+ Years", img: "/images/ChatGPT Image Jun 17, 2026, 01_01_56 PM.png" }
  ];

  return (
    <div className="bg-[#FAF7F0] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" src="/images/ChatGPT Image Jun 17, 2026, 12_56_13 PM.png" alt="Aura Beauty Salon Interior" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2B2B2B]/70 to-[#FAF7F0]"></div>
        </div>
        <motion.div 
          className="relative z-10 text-center px-4 max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase mb-4 block">Our Heritage</span>
          <h1 className="font-headline-md text-5xl md:text-6xl text-white mb-6 drop-shadow-lg">
            The Aura Philosophy
          </h1>
          <p className="text-[#EADBC8] text-body-lg mb-10 max-w-2xl mx-auto">
            Redefining luxury beauty through mindful care and aesthetic excellence since 2010.
          </p>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-section-padding px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="font-headline-md text-4xl text-[#2B2B2B] mb-6">Our Brand Story</h2>
            <p className="text-[#5C4033] text-body-md mb-6 leading-relaxed">
              Aura Beauty Salon was born from a singular vision: to create a sanctuary where the highest standards of beauty seamlessly blend with profound relaxation. We believe that true beauty emanates from within, and our treatments are designed not just to enhance your physical appearance, but to restore your inner harmony.
            </p>
            <p className="text-[#5C4033] text-body-md leading-relaxed">
              Every detail of our salon, from the soothing color palette to the meticulously selected premium products, has been curated to provide you with an unparalleled luxury experience.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="grid grid-cols-2 gap-4"
          >
            <img src="/images/ChatGPT Image Jun 17, 2026, 12_58_20 PM.png" alt="Detail 1" className="w-full h-full object-cover rounded-[16px] aspect-square shadow-lg" />
            <img src="/images/ChatGPT Image Jun 17, 2026, 12_58_49 PM.png" alt="Detail 2" className="w-full h-full object-cover rounded-[16px] aspect-square mt-8 shadow-lg" />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-section-padding bg-[#2B2B2B] text-[#FAF7F0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-[#FAF7F0]/5 p-12 rounded-[16px] border border-[#C9A227]/20 backdrop-blur-sm">
            <span className="material-symbols-outlined text-[#C9A227] text-4xl mb-4">stars</span>
            <h3 className="font-headline-sm text-3xl text-white mb-4">Our Mission</h3>
            <p className="text-[#EADBC8] leading-relaxed">
              To empower individuals by revealing their authentic beauty through personalized, high-end services in an environment of absolute tranquility and respect.
            </p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-[#FAF7F0]/5 p-12 rounded-[16px] border border-[#C9A227]/20 backdrop-blur-sm">
            <span className="material-symbols-outlined text-[#C9A227] text-4xl mb-4">visibility</span>
            <h3 className="font-headline-sm text-3xl text-white mb-4">Our Vision</h3>
            <p className="text-[#EADBC8] leading-relaxed">
              To be the globally recognized standard for luxury aesthetic care, continually innovating techniques while preserving the timeless art of hospitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-section-padding px-gutter max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#C9A227] font-label-md tracking-widest uppercase">The Artisans</span>
          <h2 className="font-headline-md text-4xl text-[#2B2B2B] mt-4">Meet Our Master Stylists</h2>
        </div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {team.map((member, idx) => (
            <motion.div key={idx} variants={fadeInUp} className="bg-white rounded-[16px] overflow-hidden shadow-lg border border-[#EADBC8] group">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="font-headline-sm text-2xl mb-1">{member.name}</h3>
                  <p className="text-[#C9A227] font-label-md text-sm">{member.role}</p>
                </div>
              </div>
              <div className="p-6 flex justify-between items-center bg-white">
                <span className="text-[#5C4033] text-sm">Exp: {member.experience}</span>
                <div className="flex gap-3">
                  <a href="#" className="w-8 h-8 rounded-full border border-[#EADBC8] flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-sm">camera_alt</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="pb-section-padding text-center">
        <Link to="/booking" className="bg-[#2B2B2B] text-[#C9A227] px-10 py-4 rounded-full font-label-md hover:shadow-xl hover:bg-[#5C4033] transition-all scale-100 hover:scale-105 inline-block border border-[#C9A227]/30">
          Experience Aura Today
        </Link>
      </section>
    </div>
  );
};

export default About;
