import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../../data/siteContent';
import './Footer.css';

const Footer = () => {
    const [servicesExpanded, setServicesExpanded] = useState(false);
    const visibleServices = SERVICES.slice(0, 5);
    const extraServices = SERVICES.slice(5);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="logo footer-logo-link" aria-label={`${BUSINESS.displayName} home`}>
                            <img
                                className="footer-logo-space"
                                src="/mehraj-key-new.png"
                                alt={BUSINESS.displayName}
                                width="2172"
                                height="724"
                            />
                        </Link>
                        <p>Key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah. Established in {BUSINESS.established}.</p>
                    </div>

                    <div className="footer-top-grid">
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><a href="/#services">Services</a></li>
                                <li><a href="/#about">About Us</a></li>
                                <li><Link to="/service-areas">Service Areas</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Services</h4>
                            <ul>
                                {visibleServices.map((service, index) => (
                                    <li key={service.title}><a href={`/#service-${index + 1}`}>{service.title}</a></li>
                                ))}
                            </ul>
                            <div className={`services-extra ${servicesExpanded ? 'services-extra--open' : ''}`} id="footer-extra-services" aria-hidden={!servicesExpanded}>
                                <ul>
                                    {extraServices.map((service, index) => (
                                        <li key={service.title}><a href={`/#service-${index + 6}`}>{service.title}</a></li>
                                    ))}
                                </ul>
                            </div>
                            <button
                                className="services-toggle"
                                type="button"
                                onClick={() => setServicesExpanded((expanded) => !expanded)}
                                aria-label={servicesExpanded ? 'Show fewer services' : 'Show more services'}
                                aria-expanded={servicesExpanded}
                                aria-controls="footer-extra-services"
                            >
                                {servicesExpanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
                            </button>
                        </div>

                        <div className="footer-col">
                            <h4>Contact</h4>
                            <ul>
                                <li><a href={BUSINESS.phoneLink}><FaPhoneAlt size={14} aria-hidden="true" /> {BUSINESS.phoneDisplay}</a></li>
                                <li><a href={buildWhatsAppUrl(`Hello, I would like to enquire with ${BUSINESS.displayName}.`)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={15} aria-hidden="true" /> WhatsApp</a></li>
                                <li><a href={`mailto:${BUSINESS.email}`}><FaEnvelope size={14} aria-hidden="true" /> {BUSINESS.email}</a></li>
                                <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer"><FaMapMarkerAlt size={14} aria-hidden="true" /> {BUSINESS.addressLine1}, {BUSINESS.addressLine2}</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-copyright">
                        <p>&copy; {new Date().getFullYear()} {BUSINESS.displayName}. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
