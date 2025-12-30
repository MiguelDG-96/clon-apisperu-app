import { Component, OnInit, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../services/gsap.service';
import { MagneticButtonDirective } from '../../directives/magnetic-button.directive';

@Component({
  selector: 'app-presentacion',
  imports: [MagneticButtonDirective],
  templateUrl: './presentacion.component.html',
  styleUrl: './presentacion.component.css'
})
export class PresentacionComponent implements AfterViewInit {
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    setTimeout(() => {
      // Título con animación suave (SIN scrub)
      gsap.fromTo('.hero-title',
        {
          opacity: 0,
          y: 60,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Descripción con fade suave (SIN scrub)
      gsap.fromTo('.hero-content p',
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Botones con fade suave
      gsap.fromTo('.hero-buttons button',
        {
          opacity: 0,
          scale: 0.95
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.4,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hero-buttons',
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Imagen del torito con entrada suave
      gsap.fromTo('.img-torito',
        {
          opacity: 0,
          scale: 0.8
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.3,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: '.hero-image',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Flotación continua del torito (sin parallax scrub que causa temblor)
      gsap.to('.img-torito', {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, 100);
  }
}
