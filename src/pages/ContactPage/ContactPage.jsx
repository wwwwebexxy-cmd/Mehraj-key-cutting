import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import useSeo from '../../hooks/useSeo';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../../data/siteContent';
import './ContactPage.css';

const ContactPage = () => {
    useSeo({
        title: 'Contact | Mehraj Key Cutting and Lock Fixing',
        description: 'Contact Mehraj Key Cutting and Lock Fixing in Al Hyle, Fujairah, opposite Big Mart, G Block.',
        canonicalUrl: `${window.location.origin}/contact`,
        ogImage: `${window.location.origin}/assets/mehraj-lockout.jpg`,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = String(formData.get('name') || '').trim();
        const service = String(formData.get('service') || '').trim();
        const details = String(formData.get('details') || '').trim();

        if (!name || !service) return;

        const message = [
            `Hello, I would like to enquire with ${BUSINESS.displayName}.`,
            `Name: ${name}`,
            `Service: ${service}`,
            details ? `Location / Details: ${details}` : '',
        ].filter(Boolean).join('\n');

        window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    };

    return (
        <main className="contact-page">
            <section className="page-hero contact-page-hero">
                <div className="container">
                    <span className="contact-page-eyebrow">{BUSINESS.displayName}</span>
                    <h1>Get in <span>touch</span></h1>
                    <p>Tell us what you need help with. Your enquiry will open in WhatsApp with the details you provide.</p>
                </div>
            </section>

            <section className="section contact-page-content">
                <div className="container contact-page-layout">
                    <div className="contact-form-panel">
                        <span className="section-tag">Send an enquiry</span>
                        <h2>How can we help?</h2>
                        <form onSubmit={handleSubmit}>
                            <label htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
                            <input id="contact-name" name="name" type="text" autoComplete="name" required />

                            <label htmlFor="contact-service">Service Required <span aria-hidden="true">*</span></label>
                            <select id="contact-service" name="service" defaultValue="" required>
                                <option value="" disabled>Select a service</option>
                                {SERVICES.map((service) => (
                                    <option key={service.title} value={service.title}>{service.title}</option>
                                ))}
                            </select>

                            <label htmlFor="contact-details">Location / Details <span className="contact-optional">(optional)</span></label>
                            <textarea id="contact-details" name="details" rows="4" />

                            <button className="contact-submit" type="submit">
                                <FaWhatsapp aria-hidden="true" /> Send enquiry on WhatsApp
                            </button>
                        </form>
                    </div>

                    <aside className="contact-side-card">
                        <img src="/assets/mehraj-lockout.jpg" alt="A locksmith assisting at a vehicle in Fujairah" loading="lazy" />
                        <div className="contact-side-content">
                            <span className="contact-side-eyebrow">Key and lock assistance</span>
                            <h2>Need help with your keys?</h2>
                            <p>{BUSINESS.addressLine1}<br />{BUSINESS.addressLine2}</p>
                            <div className="contact-side-links">
                                <a href={BUSINESS.phoneLink}><FaPhoneAlt aria-hidden="true" /> {BUSINESS.phoneDisplay}</a>
                                <a href={`mailto:${BUSINESS.email}`}><FaEnvelope aria-hidden="true" /> {BUSINESS.email}</a>
                                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer"><FaMapMarkerAlt aria-hidden="true" /> Open in Google Maps</a>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
