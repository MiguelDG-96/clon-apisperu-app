import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../services/gsap.service';

@Component({
  selector: 'app-video-publicitario',
  imports: [],
  templateUrl: './video-publicitario.component.html',
  styleUrl: './video-publicitario.component.css'
})
export class VideoPublicitarioComponent implements AfterViewInit {
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    setTimeout(() => {
      gsap.from('.banner-video', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.banner-video',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.from('.play-button', {
        scale: 0,
        rotation: 180,
        duration: 0.8,
        delay: 0.3,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: '.banner-video',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.to('.play-button', {
        scale: 1.1,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, 100);
  }
}
