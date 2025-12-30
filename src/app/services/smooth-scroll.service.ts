import { Injectable, PLATFORM_ID, inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Lenis from 'lenis';

@Injectable({
  providedIn: 'root'
})
export class SmoothScrollService {
  private platformId = inject(PLATFORM_ID);
  private ngZone = inject(NgZone);
  private lenis: Lenis | null = null;
  private rafId: number | null = null;

  init() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.ngZone.runOutsideAngular(() => {
      this.lenis = new Lenis({
        duration: 1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.8,
        touchMultiplier: 1.5,
        infinite: false,
        syncTouch: true,
        syncTouchLerp: 0.1
      });

      // Integrar Lenis con ScrollTrigger
      if (typeof window !== 'undefined' && (window as any).ScrollTrigger) {
        const ScrollTrigger = (window as any).ScrollTrigger;

        this.lenis.on('scroll', () => {
          ScrollTrigger.update();
        });
      }

      const raf = (time: number) => {
        this.lenis?.raf(time);
        this.rafId = requestAnimationFrame(raf);
      };

      this.rafId = requestAnimationFrame(raf);
    });
  }

  scrollTo(target: string | number | HTMLElement, options?: any) {
    if (this.lenis) {
      this.lenis.scrollTo(target, options);
    }
  }

  stop() {
    this.lenis?.stop();
  }

  start() {
    this.lenis?.start();
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lenis?.destroy();
    this.lenis = null;
  }

  getInstance(): Lenis | null {
    return this.lenis;
  }
}
