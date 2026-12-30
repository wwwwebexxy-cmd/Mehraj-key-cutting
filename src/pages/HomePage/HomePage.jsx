import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    FaAward, FaKey, FaCar, FaShieldAlt,
    FaMapMarkerAlt, FaPhoneAlt, FaEnvelope,
} from 'react-icons/fa';
import HeroSlider from '../../components/HeroSlider/HeroSlider';
import MarqueeBar from '../../components/MarqueeBar/Marqueebar';
import useSeo from '../../hooks/useSeo';
import { BUSINESS, SERVICES, buildWhatsAppUrl, serviceEnquiryMessage } from '../../data/siteContent';
import './HomePage.css';

const useReveal = () => {
    const ref = useRef(null);

    useEffect(() => {
        const root = ref.current;
        if (!root || !('IntersectionObserver' in window)) {
            root?.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
            return undefined;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06 });

        const elements = root.querySelectorAll('.reveal');
        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return ref;
};

const highlights = [
    { value: '2016', label: 'Established' },
    { value: 'Keys', label: 'Cutting and duplicates' },
    { value: 'Vehicle', label: 'Keys and remotes' },
    { value: 'Locks', label: 'Fixing and replacement' },
];

const features = [
    { icon: <FaAward />, label: 'Established in 2016', sub: 'Local key and lock assistance' },
    { icon: <FaKey />, label: 'Key cutting', sub: 'Replacement and duplicate keys' },
    { icon: <FaCar />, label: 'Vehicle keys', sub: 'Programming and remote enquiries' },
    { icon: <FaShieldAlt />, label: 'Door locks', sub: 'Repair and replacement options' },
];

const HomePage = () => {
    const pageRef = useReveal();

    useEffect(() => {
        if (window.location.hash) {
            const targetId = decodeURIComponent(window.location.hash.slice(1));
            const element = document.getElementById(targetId);
            if (element) {
                window.setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
            }
        }
    }, []);

    const localBusinessSchema = {
        '@context': 'https://schema.org',
        '@type': 'Locksmith',
        name: BUSINESS.name,
        telephone: BUSINESS.phoneDisplay,
        email: BUSINESS.email,
        foundingDate: BUSINESS.established,
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Al Hyle, opposite Big Mart, G Block',
            addressLocality: 'Fujairah',
            addressCountry: 'AE',
        },
    };

    useSeo({
        title: 'Mehraj Key Cutting and Lock Fixing | Al Hyle, Fujairah',
        description: 'Key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah. Established in 2016, opposite Big Mart, G Block.',
        canonicalUrl: `${window.location.origin}/`,
        ogImage: `${window.location.origin}/assets/mehraj-lockout.jpg`,
        schemas: [localBusinessSchema],
    });

    return (
        <main ref={pageRef} className="hp-root">
            <HeroSlider />

            <section className="hp-stats" aria-label="Business highlights">
                <div className="hp-stats-inner container">
                    {highlights.map((item, index) => (
                        <div className="hp-stat reveal" key={item.label} style={{ '--delay': `${index * 0.1}s` }}>
                            <div className="hp-stat-num">{item.value}</div>
                            <div className="hp-stat-bar" />
                            <div className="hp-stat-label">{item.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="hp-services section" id="services">
                <div className="container">
                    <div className="hp-section-eyebrow reveal">
                        <span className="hp-eyebrow-line" />
                        <span className="hp-eyebrow-text">Key and lock assistance</span>
                        <span className="hp-eyebrow-line" />
                    </div>
                    <h2 className="hp-section-heading reveal">Our <em>Services</em></h2>

                    <div className="hp-services-grid">
                        {SERVICES.map((service, index) => (
                            <article
                                className="hp-svc-card reveal"
                                id={`service-${index + 1}`}
                                key={service.title}
                                style={{ '--delay': `${(index % 5) * 0.07}s` }}
                            >
                                <div className="hp-svc-img-wrap">
                                    <img src={service.image} alt={service.alt} loading="lazy" />
                                    <div className="hp-svc-overlay" aria-hidden="true" />
                                </div>
                                <div className="hp-svc-body">
                                    <h3 className="hp-svc-title">{service.title}</h3>
                                    <p className="hp-svc-desc">{service.description}</p>
                                    <a
                                        className="hp-svc-enquire"
                                        href={buildWhatsAppUrl(serviceEnquiryMessage(service.title))}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Enquire about ${service.title} on WhatsApp`}
                                    >
                                        Enquire now <span aria-hidden="true">→</span>
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="hp-about section" id="about">
                <div className="hp-about-slash" aria-hidden="true" />
                <div className="container hp-about-grid">
                    <div className="hp-about-visual reveal">
                        <div className="hp-about-img-frame">
                            <img src="/assets/mehraj-lock-fixing.jpg" alt="Locksmith carefully repairing a door lock" loading="lazy" />
                        </div>
                    </div>
                    <div className="hp-about-text reveal">
                        <div className="hp-section-eyebrow hp-eyebrow-left">
                            <span className="hp-eyebrow-line" />
                            <span className="hp-eyebrow-text">About Mehraj</span>
                        </div>
                        <h2 className="hp-section-heading">
                            Local assistance for everyday <em>lock and key problems</em>
                        </h2>
                        <p>
                            {BUSINESS.displayName} provides key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah. Established in 2016, the business is located opposite Big Mart, G Block. Whether you need a duplicate key, have lost your vehicle keys, or need help with a faulty lock, contact us to discuss the right solution for your situation.
                        </p>
                        <p>
                            For vehicle services, please have proof of ownership or authorization available. Compatibility and pricing depend on the vehicle and key type.
                        </p>
                        <div className="hp-features-grid">
                            {features.map((feature, index) => (
                                <div className="hp-feature reveal" key={feature.label} style={{ '--delay': `${index * 0.08}s` }}>
                                    <div className="hp-feature-icon" aria-hidden="true">{feature.icon}</div>
                                    <div>
                                        <strong>{feature.label}</strong>
                                        <span>{feature.sub}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <MarqueeBar />

            <section className="hp-contact section" id="contact">
                <div className="container">
                    <div className="hp-section-eyebrow reveal">
                        <span className="hp-eyebrow-line" />
                        <span className="hp-eyebrow-text">Contact Mehraj</span>
                        <span className="hp-eyebrow-line" />
                    </div>
                    <h2 className="hp-section-heading reveal">Visit or <em>get in touch</em></h2>
                    <div className="hp-contact-layout">
                        <div className="hp-contact-cards reveal">
                            <div className="hp-contact-card">
                                <div className="hp-contact-card-icon" aria-hidden="true"><FaMapMarkerAlt /></div>
                                <div className="hp-contact-card-body">
                                    <h3>Find us</h3>
                                    <p>{BUSINESS.addressLine1}</p>
                                    <p>{BUSINESS.addressLine2}</p>
                                    <p><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p>
                                </div>
                            </div>
                            <div className="hp-contact-card">
                                <div className="hp-contact-card-icon" aria-hidden="true"><FaPhoneAlt /></div>
                                <div className="hp-contact-card-body">
                                    <h3>Call or WhatsApp</h3>
                                    <p><a href={BUSINESS.phoneLink}>{BUSINESS.phoneDisplay}</a></p>
                                    <p><a href={buildWhatsAppUrl(`Hello, I would like to enquire with ${BUSINESS.displayName}.`)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
                                </div>
                            </div>
                            <div className="hp-contact-card">
                                <div className="hp-contact-card-icon" aria-hidden="true"><FaEnvelope /></div>
                                <div className="hp-contact-card-body">
                                    <h3>Email</h3>
                                    <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
                                </div>
                            </div>
                            <Link to="/contact" className="hp-contact-form-link">Send an enquiry <span aria-hidden="true">→</span></Link>
                        </div>
                        <a className="hp-map reveal" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Al Hyle, Fujairah location in Google Maps">
                            <img src="/assets/mehraj-fujairah-area.jpg" alt="Illustrative Fujairah mountain and neighborhood landscape" loading="lazy" />
                            <span className="hp-map-caption">Al Hyle, Fujairah · Opposite Big Mart, G Block</span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HomePage;
