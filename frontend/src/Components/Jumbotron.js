import React from 'react';

// Jumbotron component replacement for Bootstrap 5
export const Jumbotron = ({ children, className }) => {
  return (
    <div className={`p-5 mb-4 rounded-3 ${className || ''}`}>
      {children}
    </div>
  );
};
