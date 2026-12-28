import React, { useEffect, useRef } from 'react';
import {
    FaKey, FaLock, FaCar, FaCogs, FaUnlockAlt, FaCopy,
    FaAward, FaShieldAlt, FaBolt, FaStar, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope
} from 'react-icons/fa';
import HeroSlider from '../../components/HeroSlider/HeroSlider';
import { BUSINESS, SERVICES } from '../../data/siteContent';
import './HomePage.css';

const useReveal = () => {
    const ref = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        const elements = ref.current?.querySelectorAll('.reveal');
        elements?.forEach((el) => observer.observe(el));
        return () => elements?.forEach((el) => observer.unobserve(el));
    }, []);
    return ref;
};

const useParallax = (speed = 0.5) => {
    const ref = useRef(null);
    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;
            const scrolled = window.scrollY;
            const offset = ref.current.offsetTop;
            const visible = scrolled + window.innerHeight > offset && scrolled < offset + ref.current.offsetHeight;
            if (visible) {
                const yPos = (scrolled - offset) * speed;
                const bg = ref.current.querySelector('.parallax-bg-layer');
                if (bg) bg.style.transform = 'translateY(' + yPos + 'px)';
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);
    return ref;
};

const serviceIcons = [FaKey, FaLock, FaCar, FaKey, FaUnlockAlt, FaCopy, FaCogs, FaLock];

const HomePage = () => {
    const pageRef = useReveal();
    const statsRef = useParallax(0.15);
    const aboutRef = useParallax(0.2);

    useEffect(() => {
        if (window.location.hash) {
            const targetId = decodeURIComponent(window.location.hash.slice(1));
            const target = document.getElementById(targetId);
            if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    }, []);

    return (
        <div ref={pageRef}>
            <HeroSlider />

            <section className="section stats-section" ref={statsRef}>
                <div className="parallax-bg-layer" style={{ backgroundImage: 'url(/assets/mehraj-lockout.jpg)', opacity: 0.05 }}></div>
                <div className="container">
                    <div className="stats-grid">
                        {[
                            { num: '2016', label: 'Established' },
                            { num: 'Al Hyle', label: 'Fujairah' },
                            { num: '8', label: 'Listed Services' },
                            { num: 'Keys & Locks', label: 'Local assistance' },
                        ].map((stat, i) => (
                            <div className="stat-item reveal" key={i}>
                                <h3>{stat.num}</h3>
                                <p>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" id="services">
                <div className="container">
                    <div className="section-header reveal">
                        <div className="section-tag">What We Offer</div>
                        <h2 className="section-title">Key and Lock <span>Services</span></h2>
                        <p className="section-desc">Key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah.</p>
                    </div>
                    <div className="services-grid">
                        {SERVICES.map((service, i) => {
                            const Icon = serviceIcons[i];
                            return (
                                <div className="service-card reveal" id={'service-' + (i + 1)} key={service.title}>
                                    <div className="service-card-img">
                                        <img src={service.image} alt={service.alt} loading="lazy" />
                                    </div>
                                    <div className="service-card-body">
                                        <div className="service-icon"><Icon /></div>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="section about-section" id="about" ref={aboutRef}>
                <div className="parallax-bg-layer" style={{ backgroundImage: 'url(/assets/mehraj-lock-fixing.jpg)', opacity: 0.03 }}></div>
                <div className="container">
                    <div className="about-content">
                        <div className="about-image reveal">
                            <img src="/assets/mehraj-lock-fixing.jpg" alt="A locksmith repairing a residential door lock" loading="lazy" />
                        </div>
                        <div className="about-text reveal">
                            <h2>Local assistance for everyday lock and key problems</h2>
                            <p>
                                {BUSINESS.displayName} provides key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah. Established in {BUSINESS.established}, the business is located opposite Big Mart, G Block. Whether you need a duplicate key, have lost your vehicle keys, or need help with a faulty lock, contact us to discuss the right solution for your situation.
                            </p>
                            <p>
                                For vehicle services, please have proof of ownership or authorization available. Compatibility and pricing depend on the vehicle and key type.
                            </p>
                            <div className="about-features">
                                {[
                                    { icon: <FaAward />, label: 'Established 2016' },
                                    { icon: <FaShieldAlt />, label: 'Key cutting' },
                                    { icon: <FaBolt />, label: 'Lock fixing' },
                                    { icon: <FaStar />, label: 'Vehicle keys' },
                                ].map((feature, i) => (
                                    <div className="about-feature" key={i}>
                                        <div className="about-feature-icon">{feature.icon}</div>
                                        <span>{feature.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="contact">
                <div className="container">
                    <div className="section-header reveal">
                        <div className="section-tag">Get In Touch</div>
                        <h2 className="section-title">Contact <span>Us</span></h2>
                        <p className="section-desc">Contact Mehraj Key Cutting and Lock Fixing for key and lock assistance in Al Hyle, Fujairah.</p>
                    </div>
                    <div className="contact-grid">
                        <div className="contact-info reveal">
                            <div className="contact-item">
                                <div className="contact-icon"><FaMapMarkerAlt /></div>
                                <div>
                                    <h4>Location</h4>
                                    <p>{BUSINESS.addressLine1}<br />{BUSINESS.addressLine2}</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon"><FaPhoneAlt /></div>
                                <div>
                                    <h4>Phone</h4>
                                    <p><a href={BUSINESS.phoneLink}>{BUSINESS.phoneDisplay}</a></p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon"><FaEnvelope /></div>
                                <div>
                                    <h4>Email</h4>
                                    <p><a href={'mailto:' + BUSINESS.email}>{BUSINESS.email}</a></p>
                                </div>
                            </div>
                        </div>
                        <div className="contact-map reveal">
                            <a
                                href={BUSINESS.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View Al Hyle location on Google Maps"
                                style={{
                                    display: 'flex',
                                    minHeight: '360px',
                                    height: '100%',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundImage: 'linear-gradient(rgba(10,10,10,.25),rgba(10,10,10,.65)), url(/assets/mehraj-fujairah-area.jpg)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    textDecoration: 'none',
                                }}
                            >
                                <span style={{ color: '#fff', padding: '14px 22px', background: 'rgba(10,10,10,.78)', borderRadius: '6px' }}>
                                    View Al Hyle, Fujairah on Google Maps
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
