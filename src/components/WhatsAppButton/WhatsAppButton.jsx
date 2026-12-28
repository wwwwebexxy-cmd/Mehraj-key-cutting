import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteContent';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const message = `Hello, I would like to enquire with ${BUSINESS.displayName} `;

  return (
    <a
      className="floating-whatsapp"
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS.displayName} on WhatsApp`}
    >
      <FaWhatsapp aria-hidden="true" focusable="false" />
    </a>
  );
};

export default WhatsAppButton;
