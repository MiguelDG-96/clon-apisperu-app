import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({
  providedIn: 'root'
})
export class GsapService {
  private platformId = inject(PLATFORM_ID);
  private isInitialized = false;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
      this.isInitialized = true;

      // Configurar ScrollTrigger para trabajar mejor con Lenis
      ScrollTrigger.config({
        autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
        ignoreMobileResize: true
      });

      // Configuración por defecto para todos los ScrollTriggers
      ScrollTrigger.defaults({
        markers: false,
        scroller: window
      });

      // Exponer ScrollTrigger globalmente para Lenis
      if (typeof window !== 'undefined') {
        (window as any).ScrollTrigger = ScrollTrigger;
      }
    }
  }

  getGsap() {
    if (!this.isInitialized) {
      console.warn('GSAP is not available in SSR context');
      return null;
    }
    return gsap;
  }

  getScrollTrigger() {
    if (!this.isInitialized) {
      console.warn('ScrollTrigger is not available in SSR context');
      return null;
    }
    return ScrollTrigger;
  }

  isReady(): boolean {
    return this.isInitialized;
  }

  fadeIn(element: string | Element, options?: gsap.TweenVars) {
    if (!this.isInitialized) return;
    return gsap.from(element, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      ...options
    });
  }

  fadeInStagger(elements: string | Element[], options?: gsap.TweenVars) {
    if (!this.isInitialized) return;
    return gsap.from(elements, {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      ...options
    });
  }

  scaleIn(element: string | Element, options?: gsap.TweenVars) {
    if (!this.isInitialized) return;
    return gsap.from(element, {
      opacity: 0,
      scale: 0.8,
      duration: 1,
      ease: 'back.out(1.7)',
      ...options
    });
  }

  slideInLeft(element: string | Element, options?: gsap.TweenVars) {
    if (!this.isInitialized) return;
    return gsap.from(element, {
      opacity: 0,
      x: -100,
      duration: 1,
      ease: 'power3.out',
      ...options
    });
  }

  slideInRight(element: string | Element, options?: gsap.TweenVars) {
    if (!this.isInitialized) return;
    return gsap.from(element, {
      opacity: 0,
      x: 100,
      duration: 1,
      ease: 'power3.out',
      ...options
    });
  }

  createScrollAnimation(element: string | Element, animationVars: gsap.TweenVars, triggerOptions?: ScrollTrigger.Vars) {
    if (!this.isInitialized) return;
    return gsap.from(element, {
      ...animationVars,
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...triggerOptions
      }
    });
  }

  killAllScrollTriggers() {
    if (!this.isInitialized) return;
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }

  refreshScrollTrigger() {
    if (!this.isInitialized) return;
    ScrollTrigger.refresh();
  }
}
