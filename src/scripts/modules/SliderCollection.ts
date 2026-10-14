import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

const rootSelector = '[data-js-slider]';

class Slider {
  selectors = {
    swiper: '[data-js-swiper]',
    previousButton: '.swiper-button-prev',
    nextButton: '.swiper-button-next',
  };

  rootElement: HTMLElement;
  swiperElement: HTMLElement | null;
  previousButtonElement: HTMLElement | null;
  nextButtonElement: HTMLElement | null;

  constructor(rootElement: HTMLElement) {
    this.rootElement = rootElement;
    this.swiperElement = this.rootElement.querySelector(this.selectors.swiper);
    this.previousButtonElement = this.rootElement.querySelector(this.selectors.previousButton);
    this.nextButtonElement = this.rootElement.querySelector(this.selectors.nextButton);

    this.init();
  }

  init() {
    if (!this.swiperElement || !this.previousButtonElement || !this.nextButtonElement) {
      return;
    }

    const slideCount = this.swiperElement.querySelectorAll('.swiper-slide').length;

    if (!slideCount) {
      return;
    }

    new Swiper(this.swiperElement, {
      modules: [Navigation],

      slidesPerView: 1,
      spaceBetween: 20,
      watchOverflow: true,

      navigation: {
        prevEl: this.previousButtonElement,
        nextEl: this.nextButtonElement,
      },

      breakpoints: {
        640: {
          slidesPerView: Math.min(2, slideCount),
        },

        1024: {
          slidesPerView: Math.min(3, slideCount),
          allowTouchMove: false,
        },
      },
    });
  }
}

class SliderCollection {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Slider(element);
    });
  }
}

export default SliderCollection;
