import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2B2B2B] py-section-padding border-t border-primary/20 mt-auto text-[#FAF7F0]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-gutter max-w-container-max mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="font-headline-sm text-headline-sm text-primary mb-6">Aura Beauty Salon</div>
          <p className="text-on-surface-variant text-body-md mb-8">A sanctuary of calm and high-end aesthetic care, where every service is treated as a piece of art.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
            <a className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined text-sm">favorite</span>
            </a>
          </div>
        </div>
        <div>
          <h5 className="font-label-md text-label-md text-primary mb-6 tracking-widest uppercase">Navigation</h5>
          <ul className="space-y-4">
            <li><Link className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" to="/services">Services</Link></li>
            <li><Link className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" to="/about">Our Artisans</Link></li>
            <li><Link className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" to="/gallery">The Gallery</Link></li>
            <li><Link className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-label-md text-label-md text-primary mb-6 tracking-widest uppercase">Legal</h5>
          <ul className="space-y-4">
            <li><a className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" href="#">Privacy Policy</a></li>
            <li><a className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" href="#">Terms of Service</a></li>
            <li><a className="text-surface hover:text-primary underline-offset-4 hover:underline transition-opacity" href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-label-md text-label-md text-primary mb-6 tracking-widest uppercase">Contact</h5>
          <ul className="space-y-4 text-surface text-body-md">
            <li>123 Serenity Blvd,<br/>Restoration District, NY 10001</li>
            <li>hello@aurasalon.com</li>
            <li>(555) 287-2227</li>
          </ul>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-gutter mt-20 pt-8 border-t border-primary/10 text-center text-surface text-label-md font-label-md">
        © 2024 Aura Beauty Salon. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
