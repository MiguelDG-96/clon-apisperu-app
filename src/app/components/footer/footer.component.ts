import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../services/gsap.service';
import { MagneticButtonDirective } from '../../directives/magnetic-button.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MagneticButtonDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements AfterViewInit {
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);

  currentYear = new Date().getFullYear();

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    setTimeout(() => {
      // Animación de las columnas del footer
      gsap.fromTo('.footer-column',
        {
          opacity: 0,
          y: 40
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer',
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Animación de los enlaces sociales
      gsap.fromTo('.social-link',
        {
          opacity: 0,
          scale: 0
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.footer-social',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Animación del wave
      gsap.from('.footer-wave path', {
        y: -20,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 90%',
          toggleActions: 'play none none none',
          once: true
        }
      });

      // Animación del copyright
      gsap.from('.footer-bottom-content', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer-bottom',
          start: 'top 95%',
          toggleActions: 'play none none none',
          once: true
        }
      });
    }, 100);
  }
}
