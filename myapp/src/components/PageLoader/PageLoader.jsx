import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS } from '../../data/siteContent';
import './PageLoader.css';

const PageLoader = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  if (!loading) return null;

  return (
    <div className="page-loader">
      <div className="loader-content">
        <div className="loader-circle"></div>
        <div className="loader-logo-container">
          <img src="/assets/mehraj-key-new.png" alt={BUSINESS.displayName} className="loader-logo" width="2172" height="724" />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
