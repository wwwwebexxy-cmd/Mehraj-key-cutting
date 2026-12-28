import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './PageLoader.css';

const PageLoader = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600); // Consistent delay for all page changes (including anchors)

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  if (!loading) return null;

  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <div className="loader-content" aria-hidden="true">
        <div className="loader-circle"></div>
      </div>
    </div>
  );
};

export default PageLoader;
