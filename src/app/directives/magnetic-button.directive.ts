import { Directive, ElementRef, HostListener, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GsapService } from '../services/gsap.service';

@Directive({
  selector: '[appMagneticButton]',
  standalone: true
})
export class MagneticButtonDirective implements OnInit {
  private el = inject(ElementRef);
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = false;

  ngOnInit() {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.el.nativeElement.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)';
    }
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    if (!this.isBrowser) return;
    const gsap = this.gsapService.getGsap();
    if (!gsap) return;

    gsap.to(this.el.nativeElement, {
      scale: 1.05,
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
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)'
    });
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isBrowser) return;
    const gsap = this.gsapService.getGsap();
    if (!gsap) return;

    const rect = this.el.nativeElement.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(this.el.nativeElement, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out'
    });
  }
}
