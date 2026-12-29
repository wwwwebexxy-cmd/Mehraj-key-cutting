import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { BUSINESS } from '../../data/siteContent';
import './Navbar.css';

const navbarVariants = {
    hidden: { opacity: 0, y: -40 },
    visible: {
        opacity: 1, y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.3,
            when: 'beforeChildren',
            staggerChildren: 0.08,
        },
    },
};

const navLinkVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: {
        opacity: 1, y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const toggleMenu = () => setMenuOpen(prev => !prev);
    const closeMenu = () => setMenuOpen(false);

    const handleCall = (e) => {
        e.preventDefault();
        window.location.href = BUSINESS.phoneLink;
        setTimeout(() => setMenuOpen(false), 150);
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            id="navbar"
            variants={navbarVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="navbar-container">
                <motion.div variants={navLinkVariants}>
                    <Link to="/" className="logo" onClick={closeMenu} aria-label={`${BUSINESS.displayName} home`}>
                        <img
                            className="logo-space"
                            src="/mehraj-key-new.png"
                            alt={BUSINESS.displayName}
                            width="2172"
                            height="724"
                        />
                    </Link>
                </motion.div>

                <div className={`nav-backdrop ${menuOpen ? 'open' : ''}`} onClick={closeMenu} aria-hidden="true" />

                <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="main-navigation">
                    <motion.li variants={navLinkVariants}>
                        <Link to="/" className={isActive('/')} onClick={closeMenu}>Home</Link>
                    </motion.li>
                    <motion.li variants={navLinkVariants}>
                        <a href="/#services" onClick={closeMenu}>Services</a>
                    </motion.li>
                    <motion.li variants={navLinkVariants}>
                        <a href="/#about" onClick={closeMenu}>About</a>
                    </motion.li>
                    <motion.li variants={navLinkVariants}>
                        <Link to="/service-areas" className={isActive('/service-areas')} onClick={closeMenu}>Service Areas</Link>
                    </motion.li>
                    <motion.li variants={navLinkVariants}>
                        <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>Contact</Link>
                    </motion.li>
                    <motion.li variants={navLinkVariants}>
                        <a href={BUSINESS.phoneLink} className="nav-cta" onClick={handleCall}>
                            <FaPhoneAlt size={13} aria-hidden="true" /> Call Now
                        </a>
                    </motion.li>
                </ul>

                <button
                    type="button"
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    <span></span><span></span><span></span>
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
