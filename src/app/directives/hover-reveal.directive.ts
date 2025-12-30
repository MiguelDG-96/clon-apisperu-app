import { Directive, ElementRef, HostListener, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../services/gsap.service';

@Directive({
  selector: '[appHoverReveal]',
  standalone: true
})
export class HoverRevealDirective implements OnInit {
  private el = inject(ElementRef);
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = false;

  ngOnInit() {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    if (!this.isBrowser) return;
    const gsap = this.gsapService.getGsap();
    if (!gsap) return;

    gsap.to(this.el.nativeElement, {
      y: -5,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (!this.isBrowser) return;
    const gsap = this.gsapService.getGsap();
    if (!gsap) return;

    gsap.to(this.el.nativeElement, {
      y: 0,
      duration: 0.3,
      ease: 'power2.out'
    });
  }
}
