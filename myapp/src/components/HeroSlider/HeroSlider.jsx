import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Parallax, Pagination, Autoplay } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import './HeroSlider.css';

const slides = [
  {
    image: '/assets/mehraj-key-cutting.jpg',
    subtitle: 'Al Hyle - Fujairah',
    title: 'Need a key cut? <span>We can help.</span>',
    description: 'Key cutting and lock fixing in Al Hyle, Fujairah.',
    btnText: 'Explore Services'
  },
  {
    image: '/assets/mehraj-key-programming.jpg',
    subtitle: 'Vehicle key assistance',
    title: 'Smart keys. <span>Reliable solutions.</span>',
    description: 'Enquire about vehicle keys and remotes.',
    btnText: 'Explore Services'
  },
  {
    image: '/assets/mehraj-lock-fixing.jpg',
    subtitle: 'Lock fixing and replacement',
    title: 'Door locks. <span>Expert assistance.</span>',
    description: 'Ask us about lock fixing and replacement options.',
    btnText: 'Explore Services'
  },
  {
    image: '/assets/mehraj-fujairah-area.jpg',
    subtitle: 'Established 2016',
    title: 'Your local key &amp; <span>lock service.</span>',
    description: 'Serving Al Hyle, Fujairah since 2016.',
    btnText: 'Explore Services'
  }
];

const HeroSlider = () => (
  <div className="artistic-parallax-slider">
    <Swiper
      speed={1200}
      parallax={true}
      pagination={{ clickable: true }}
      autoplay={{ delay: 6000, disableOnInteraction: false }}
      loop={true}
      modules={[Parallax, Pagination, Autoplay]}
      className="mySwiper"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div
            className="parallax-bg"
            style={{ backgroundImage: 'url(' + slide.image + ')' }}
            data-swiper-parallax="-20%"
          ></div>
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <div
              className="slide-subtitle"
              data-swiper-parallax="-300"
              data-swiper-parallax-opacity="0"
              data-swiper-parallax-scale="0.8"
            >
              {slide.subtitle}
            </div>
            <div
              className="slide-title"
              data-swiper-parallax="-500"
              data-swiper-parallax-opacity="0"
              data-swiper-parallax-scale="1.2"
              dangerouslySetInnerHTML={{ __html: slide.title }}
            ></div>
            <div data-swiper-parallax="-900" data-swiper-parallax-opacity="0">
              <a href="/#services" className="slide-btn">
                {slide.btnText} <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default HeroSlider;