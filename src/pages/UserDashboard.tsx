import React from 'react';
import { mockUser, upcomingAppointments, favoriteServices, recommendedOffers } from '../data/mockData';

const UserDashboard: React.FC = () => {
  return (
    <>
      {/* Header section */}
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary mb-2">Welcome, {mockUser.name.split(' ')[0]}</h1>
          <p className="text-body-lg text-on-surface-variant">Your sanctuary for restoration awaits.</p>
        </div>
        <div className="hidden md:block">
          <button className="px-8 py-3 border border-secondary text-secondary rounded-full text-label-md font-label-md hover:bg-primary/5 transition-all uppercase tracking-widest">
            Book New Service
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Appointments Section */}
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline-sm text-headline-sm text-primary">Upcoming Appointments</h2>
            <a className="text-label-md font-label-md text-secondary hover:underline underline-offset-4" href="#">View Calendar</a>
          </div>
          
          <div className="space-y-4">
            {upcomingAppointments.map((appt) => (
              <div key={appt.id} className={`glass-panel p-6 rounded-2xl flex flex-col md:flex-row md:items-center gap-6 hover:scale-[1.01] transition-transform duration-300 ${appt.status === 'Pending' ? 'opacity-80' : ''}`}>
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover" src={appt.imageUrl} alt={appt.serviceName} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${appt.statusColor}`}></span>
                    <span className={`text-[10px] font-label-md uppercase tracking-widest ${appt.statusTextColor}`}>{appt.status}</span>
                  </div>
                  <h3 className="font-headline-sm text-[20px] text-on-surface mb-1">{appt.serviceName}</h3>
                  <p className="text-body-md text-on-surface-variant">{appt.provider}</p>
                </div>
                <div className="md:text-right">
                  <p className="font-headline-sm text-[20px] text-primary">{appt.date}</p>
                  <p className="text-body-md text-on-surface-variant">{appt.time} • {appt.duration}</p>
                </div>
                <div className="flex gap-2">
                  {appt.status === 'Confirmed' ? (
                    <>
                      <button className="p-2 hover:bg-primary/5 rounded-full transition-colors text-on-surface-variant">
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button className="p-2 hover:bg-error/5 rounded-full transition-colors text-error">
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </>
                  ) : (
                    <button className="p-2 hover:bg-primary/5 rounded-full transition-colors text-on-surface-variant">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Favorite Services Quick Book */}
          <div className="mt-12">
            <h2 className="font-headline-sm text-headline-sm text-primary mb-6">Favorite Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favoriteServices.map((service) => (
                <div key={service.id} className="glass-panel p-5 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-secondary transition-all">
                  <div>
                    <p className="font-headline-sm text-body-lg text-on-surface mb-1">{service.name}</p>
                    <p className="text-label-md font-label-md text-secondary">${service.price}</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">add_circle</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sidebar Content */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Loyalty Card */}
          <div className="bg-primary text-on-primary p-8 rounded-3xl relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <span className="text-[10px] font-label-md uppercase tracking-[0.2em] opacity-80">Aura Rewards</span>
              <div className="mt-6 mb-8">
                <h3 className="text-display-lg-mobile font-display-lg leading-none">{mockUser.points.toLocaleString()}</h3>
                <p className="text-label-md font-label-md mt-1 opacity-90">Points Accumulated</p>
              </div>
              <div className="space-y-4">
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-[75%] h-full bg-secondary-fixed"></div>
                </div>
                <div className="flex justify-between text-[11px] font-label-md uppercase tracking-wider">
                  <span>{mockUser.tierName}</span>
                  <span>{mockUser.pointsToNext} pts to {mockUser.nextTier}</span>
                </div>
              </div>
              <button className="mt-8 w-full py-3 bg-surface text-primary rounded-xl text-label-md font-label-md hover:bg-primary-container transition-colors">
                Explore Rewards
              </button>
            </div>
            {/* Abstract Background Decoration */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary-fixed-dim/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary-fixed/10 rounded-full blur-2xl"></div>
          </div>

          {/* Recommended Offers / Small Cards */}
          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="font-headline-sm text-body-lg text-primary mb-4">Recommended for You</h3>
            <div className="space-y-4">
              {recommendedOffers.map((offer) => (
                <div key={offer.id} className="flex gap-4 group cursor-pointer">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={offer.imageUrl} alt={offer.name} />
                  </div>
                  <div>
                    <h4 className="text-label-md font-label-md text-on-surface mb-1">{offer.name}</h4>
                    <p className="text-[12px] text-on-surface-variant">{offer.cost}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact/Support Mini Card */}
          <div className="border border-outline-variant/30 p-6 rounded-3xl text-center">
            <span className="material-symbols-outlined text-primary mb-2">support_agent</span>
            <p className="text-label-md font-label-md text-on-surface mb-1">Need assistance?</p>
            <p className="text-[12px] text-on-surface-variant mb-4">Our concierge is here for you 24/7</p>
            <button className="text-secondary text-label-md font-label-md border-b border-secondary/30 hover:border-secondary transition-all">Chat Now</button>
          </div>
        </aside>
      </div>
    </>
  );
};

export default UserDashboard;
