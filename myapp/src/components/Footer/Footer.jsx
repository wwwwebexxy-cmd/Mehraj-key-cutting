import { Link } from 'react-router-dom';
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../../data/siteContent';
import './Footer.css';

const Footer = () => (
    <footer className="footer">
        <div className="container">
            <div className="footer-top">
                <div className="footer-brand">
                    <Link to="/" className="logo" aria-label={BUSINESS.displayName + ' home'}>
                        <img src="/assets/mehraj-key-new.png" alt={BUSINESS.displayName} className="footer-logo-img" width="2172" height="724" />
                    </Link>
                    <p>Key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah. Established in {BUSINESS.established}.</p>
                </div>

                <div className="footer-top-grid">
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Services</Link></li>
                            <li><a href="/#about">About Us</a></li>
                            <li><a href="/#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul>
                            {SERVICES.slice(0, 5).map((service) => (
                                <li key={service.title}><Link to="/products">{service.title}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Contact</h4>
                        <ul>
                            <li><a href={BUSINESS.phoneLink}><FaPhoneAlt size={14} aria-hidden="true" /> {BUSINESS.phoneDisplay}</a></li>
                            <li><a href={buildWhatsAppUrl('Hello, I would like to enquire with ' + BUSINESS.displayName + '.')} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={15} aria-hidden="true" /> WhatsApp</a></li>
                            <li><a href={'mailto:' + BUSINESS.email}><FaEnvelope size={14} aria-hidden="true" /> {BUSINESS.email}</a></li>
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

export default Footer;
