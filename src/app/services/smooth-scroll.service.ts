import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SmoothScrollService {
  private platformId = inject(PLATFORM_ID);

  init() {
    // Servicio desactivado - usando scroll nativo del navegador
    // Las animaciones de GSAP funcionan perfectamente con scroll nativo
  }

  scrollTo(target: string | number | HTMLElement, offset = 0) {
    if (!isPlatformBrowser(this.platformId)) return;

    let targetPosition = 0;

    if (typeof target === 'number') {
      targetPosition = target;
    } else if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (element) {
        targetPosition = (element as HTMLElement).offsetTop;
      }
    } else if (target instanceof HTMLElement) {
      targetPosition = target.offsetTop;
    }

    // Usar scroll nativo con smooth behavior
    window.scrollTo({
      top: targetPosition + offset,
      behavior: 'smooth'
    });
  }

  stop() {
    // No hace nada
  }

  start() {
    // No hace nada
  }

  destroy() {
    // No hace nada
  }
}
