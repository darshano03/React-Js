import {
  Navigation,
  Pagination,
  Scrollbar,
  EffectCoverflow,
} from 'swiper/modules';

export const TestimonialSwiperConfig = {
  modules: [Navigation, Pagination, Scrollbar, EffectCoverflow],
  effect: 'coverflow',
  coverflowEffect: {
    rotate: -30,
    depth: 300,
    modifier: 1,
    slideShadows: false,
  },
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 30,
  grabCursor: true,
  pagination: { clickable: true },
  navigation: {
    nextEl: '.swiper-button-next1',
    prevEl: '.swiper-button-prev1',
  },
  scrollbar: { draggable: true },
    autoplay: {
    delay: 1000,  
    disableOnInteraction: false, 
  },
};
