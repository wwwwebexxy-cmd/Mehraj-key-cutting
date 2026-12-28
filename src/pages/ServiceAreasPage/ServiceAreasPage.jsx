import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import useSeo from '../../hooks/useSeo';
import { BUSINESS } from '../../data/siteContent';
import './ServiceAreasPage.css';

const ServiceAreasPage = () => {
    useSeo({
        title: 'Service Areas | Mehraj Key Cutting and Lock Fixing',
        description: 'Find Mehraj Key Cutting and Lock Fixing in Al Hyle, Fujairah, opposite Big Mart, G Block.',
        canonicalUrl: `${window.location.origin}/service-areas`,
        ogImage: `${window.location.origin}/assets/mehraj-fujairah-area.jpg`,
    });

    return (
        <main className="service-areas-page">
            <section className="page-hero service-areas-hero">
                <div className="container">
                    <span className="service-areas-eyebrow">{BUSINESS.displayName}</span>
                    <h1>Service <span>Areas</span></h1>
                    <p>Visit us in Al Hyle, Fujairah.</p>
                </div>
            </section>

            <section className="section service-areas-content">
                <div className="container">
                    <div className="service-area-layout">
                        <div className="service-area-copy">
                            <span className="section-tag">Our location</span>
                            <h2>Al Hyle, Fujairah</h2>
                            <p className="service-area-address">Opposite Big Mart, G Block</p>
                            <p>Contact us to ask about key cutting, lock fixing, and vehicle key assistance at this location.</p>
                            <div className="service-area-actions">
                                <a className="btn-primary" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
                                    <FaMapMarkerAlt aria-hidden="true" /> View on Google Maps
                                </a>
                                <a className="btn-secondary" href={BUSINESS.phoneLink}>
                                    <FaPhoneAlt aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
                                </a>
                            </div>
                            <Link className="service-area-contact-link" to="/contact">Send an enquiry</Link>
                        </div>
                        <a className="service-area-image" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Al Hyle, Fujairah in Google Maps">
                            <img src="/assets/mehraj-fujairah-area.jpg" alt="Illustrative Fujairah mountain foothills and neighborhood landscape" />
                            <span>Al Hyle, Fujairah</span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServiceAreasPage;
