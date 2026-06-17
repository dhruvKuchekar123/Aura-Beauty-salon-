import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const DashboardLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-64 fixed inset-y-0 left-0 bg-surface-container-lowest border-r border-outline-variant/30 hidden md:flex flex-col z-50">
        <div className="p-8">
          <span className="font-headline-md text-headline-md tracking-tighter text-primary">Aura Beauty Salon</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-container text-on-primary-container font-semibold transition-all" to="/dashboard">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
            <span className="text-label-md font-label-md">Appointments</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-primary/5 transition-all" to="#">
            <span className="material-symbols-outlined">history</span>
            <span className="text-label-md font-label-md">History</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-primary/5 transition-all" to="#">
            <span className="material-symbols-outlined">favorite</span>
            <span className="text-label-md font-label-md">Favorites</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-primary/5 transition-all" to="#">
            <span className="material-symbols-outlined">card_membership</span>
            <span className="text-label-md font-label-md">Loyalty</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-primary/5 transition-all" to="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-label-md font-label-md">Settings</span>
          </Link>
        </nav>
        <div className="p-6 mt-auto border-t border-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
              <span className="material-symbols-outlined">person</span>
            </div>
            <div>
              <p className="text-label-md font-label-md text-on-surface">Elena Vance</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Premium Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-gutter md:p-margin-desktop bg-background/50 relative">
        <Outlet />
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-xl border-t border-outline-variant/20 flex justify-around items-center py-3 px-4 z-[60]">
        <Link className="flex flex-col items-center gap-1 text-secondary" to="/dashboard">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
          <span className="text-[10px] font-label-md uppercase">Home</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="#">
          <span className="material-symbols-outlined">favorite</span>
          <span className="text-[10px] font-label-md uppercase">Favs</span>
        </Link>
        <div className="-mt-8 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 cursor-pointer">
          <span className="material-symbols-outlined text-white">add</span>
        </div>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="#">
          <span className="material-symbols-outlined">card_membership</span>
          <span className="text-[10px] font-label-md uppercase">Loyalty</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-label-md uppercase">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default DashboardLayout;
