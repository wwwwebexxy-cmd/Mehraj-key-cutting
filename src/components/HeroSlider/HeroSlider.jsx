import React, { useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Parallax } from 'swiper/modules';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteContent';
import 'swiper/css';
import 'swiper/css/pagination';
import './HeroSlider.css';

const slides = [
    {
        image: '/assets/mehraj-lockout.jpg',
        subtitle: 'Al Hyle · Fujairah',
        title: 'Need a key cut? We can help.',
        description: 'Key cutting and lock fixing in Al Hyle, Fujairah.',
    },
    {
        image: '/assets/mehraj-key-programming.jpg',
        subtitle: 'Vehicle Keys and Remotes',
        title: 'Smart keys. Reliable solutions.',
        description: 'Enquire about vehicle keys and remotes.',
    },
    {
        image: '/assets/mehraj-lock-fixing.jpg',
        subtitle: 'Lock Fixing and Replacement',
        title: 'Door locks. Expert assistance.',
        description: 'Ask us about lock fixing and replacement options.',
    },
    {
        image: '/assets/mehraj-fujairah-area.jpg',
        subtitle: 'Mehraj Key Cutting and Lock Fixing',
        title: 'Your local key & lock service.',
        description: 'Serving Al Hyle, Fujairah since 2016.',
    },
];

const bgVariants = {
    initial: { scale: 1.12 },
    animate: { scale: 1, transition: { duration: 6, ease: [0.25, 0.46, 0.45, 0.94] } },
    reduced: { scale: 1 },
};

const subtitleVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
};

const titleVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35 } },
};

const descriptionVariants = {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.5 } },
};

const actionsVariants = {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.65 } },
};

const SlideContent = ({ slide }) => (
    <>
        <motion.div className="slide-subtitle" variants={subtitleVariants} initial="initial" animate="animate">
            {slide.subtitle}
        </motion.div>
        <motion.h1 className="slide-title" variants={titleVariants} initial="initial" animate="animate">
            {slide.title}
        </motion.h1>
        <motion.p className="slide-text" variants={descriptionVariants} initial="initial" animate="animate">
            {slide.description}
        </motion.p>
        <motion.div className="slide-actions" variants={actionsVariants} initial="initial" animate="animate">
            <a
                href={buildWhatsAppUrl(`Hello, I would like to enquire with ${BUSINESS.displayName}.`)}
                className="slide-btn slide-btn--whatsapp"
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaWhatsapp aria-hidden="true" /> WhatsApp Us
            </a>
            <a href={BUSINESS.phoneLink} className="slide-btn slide-btn--call">
                <FaPhoneAlt aria-hidden="true" /> Call Now
            </a>
        </motion.div>
    </>
);

const HeroSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const reduceMotion = useReducedMotion();

    const handleSlideChange = useCallback((swiper) => {
        setActiveIndex(swiper.realIndex);
    }, []);

    return (
        <div className="artistic-parallax-slider" role="region" aria-roledescription="carousel" aria-label="Mehraj key and lock services">
            <Swiper
                speed={reduceMotion ? 0 : 1200}
                parallax={!reduceMotion}
                pagination={{ clickable: true }}
                autoplay={reduceMotion ? false : { delay: 6000, disableOnInteraction: false }}
                loop
                modules={[Parallax, Pagination, Autoplay]}
                className="mySwiper"
                onSlideChange={handleSlideChange}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.title}>
                        <motion.div
                            className="parallax-bg"
                            style={{ backgroundImage: `url(${slide.image})` }}
                            variants={bgVariants}
                            initial="initial"
                            animate={reduceMotion ? 'reduced' : activeIndex === index ? 'animate' : 'initial'}
                            key={`bg-${index}-${activeIndex === index ? 'active' : 'idle'}`}
                        />
                        <div className="slide-overlay" aria-hidden="true" />
                        <div className="slide-content">
                            {activeIndex === index && <SlideContent slide={slide} />}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroSlider;
