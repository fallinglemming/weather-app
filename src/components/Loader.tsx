import React from 'react';

export const Loader: React.FC = () => (
  <div className="loader-overlay">
    <div className="loader-spinner">
      <div className="spinner-ring" />
      <div className="spinner-ring spinner-ring--2" />
      <div className="spinner-ring spinner-ring--3" />
    </div>
  </div>
);
