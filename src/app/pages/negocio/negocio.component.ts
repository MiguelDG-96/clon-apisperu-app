import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../services/gsap.service';
import { MagneticButtonDirective } from '../../directives/magnetic-button.directive';

@Component({
  selector: 'app-negocio',
  imports: [MagneticButtonDirective],
  templateUrl: './negocio.component.html',
  styleUrl: './negocio.component.css'
})
export class NegocioComponent implements AfterViewInit {
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    setTimeout(() => {
      gsap.from('.img-laptop', {
        opacity: 0,
        x: -150,
        rotation: -15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.negocio',
          start: 'top 70%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from('.negocio-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.negocio-content',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from('.negocio-content p', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.negocio-content',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from('.btn-video', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        delay: 0.4,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: '.negocio-content',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.to('.img-laptop', {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: '.negocio',
          start: 'top bottom',
          end: 'bottom top'
        }
      });
    }, 100);
  }
}
