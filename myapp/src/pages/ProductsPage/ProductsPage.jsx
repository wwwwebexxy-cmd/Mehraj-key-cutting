import React, { useEffect, useRef } from 'react';
import { FaKey, FaLock, FaCar, FaUnlockAlt, FaCopy, FaCogs, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../../data/siteContent';
import './ProductsPage.css';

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

const serviceIcons = [FaKey, FaLock, FaCar, FaKey, FaUnlockAlt, FaCopy, FaCogs, FaLock];
const products = SERVICES.map((service, index) => {
    const titleWords = service.title.split(' ');
    const titleLead = titleWords.shift();
    return {
        img: service.image,
        alt: service.alt,
        title: [titleLead, titleWords.join(' ')],
        desc: service.description,
        icon: serviceIcons[index],
        heading: 'Service details',
        points: [
            service.description,
            'Contact us to discuss the right solution for your situation.',
        ],
        reverse: index % 2 === 1,
    };
});

const ProductsPage = () => {
    const pageRef = useReveal();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div ref={pageRef}>
            <section className="page-hero">
                <div className="container">
                    <h1>Key and Lock <span>Services</span></h1>
                    <p>Key cutting, lock fixing, and vehicle key assistance in Al Hyle, Fujairah.</p>
                </div>
            </section>

            {products.map((product, i) => {
                const Icon = product.icon;
                return (
                    <section
                        className="product-section"
                        key={product.title.join(' ')}
                        style={product.reverse ? { background: 'var(--bg-secondary)' } : {}}
                    >
                        <div className="container">
                            <div className={'product-layout' + (product.reverse ? ' reverse' : '') + ' reveal'}>
                                <div className="product-image">
                                    <img src={product.img} alt={product.alt} loading="lazy" />
                                </div>
                                <div className="product-content">
                                    <h2>{product.title[0]} <span>{product.title[1]}</span></h2>
                                    <p>{product.desc}</p>
                                    <div className="importance-box">
                                        <h4><Icon /> {product.heading}</h4>
                                        <ul>
                                            {product.points.map((point, j) => <li key={j}>{point}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                );
            })}

            <section className="section">
                <div className="container">
                    <div className="cta-banner reveal">
                        <h2>Need help with your keys?</h2>
                        <p>Contact Mehraj Key Cutting and Lock Fixing in Al Hyle, Fujairah.</p>
                        <a
                            href={buildWhatsAppUrl('Hello, I would like to enquire with ' + BUSINESS.displayName + '.')}
                            className="btn-white"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaWhatsapp /> WhatsApp Us
                        </a>
                        <a href={BUSINESS.phoneLink} className="btn-white">
                            <FaPhoneAlt /> Call {BUSINESS.phoneDisplay}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductsPage;