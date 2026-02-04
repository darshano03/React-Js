import {
  Navigation,
  Pagination,
  Scrollbar,
  EffectCoverflow,
  Autoplay,
} from 'swiper/modules';

export const TestimonialSwiperConfig = {
  modules: [
    Navigation,
    Pagination,
    Scrollbar,
    EffectCoverflow,
    Autoplay,
  ],

  effect: 'coverflow',

  coverflowEffect: {
    rotate: -30,        
    stretch: 0,
    depth: 200,        
    modifier: 1,
    slideShadows: false,
  },

  slidesPerView: 'auto',
  centeredSlides: true,   
  loop: true,
  spaceBetween: 30,
  grabCursor: true,

  // autoplay: {
  //   delay: 5000,
  //   disableOnInteraction: false,
  // },

  pagination: {
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  scrollbar: {
    draggable: true,
  },
};
