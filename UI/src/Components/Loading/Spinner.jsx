import React from 'react';
import './Spinner.css'; // Make sure to create this CSS file for styling

const Spinner = () => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
};

export default Spinner;
