import React from 'react';

const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface-container-lowest">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">{title}</h1>
      <p className="text-body-lg text-on-surface-variant">This page is under construction.</p>
    </div>
  );
};

export default PlaceholderPage;
