import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../services/gsap.service';
import { MagneticButtonDirective } from '../../directives/magnetic-button.directive';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  buttonText: string;
  badge?: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, MagneticButtonDirective],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css'
})
export class PricingComponent implements AfterViewInit {
  private gsapService = inject(GsapService);
  private platformId = inject(PLATFORM_ID);

  plans: PricingPlan[] = [
    {
      name: 'Free',
      price: '0',
      period: 'Gratis para siempre',
      description: 'Perfecto para probar nuestro servicio',
      features: [
        '100 consultas al mes',
        'Soporte por email',
        'Documentación básica',
        'API REST estándar',
        'Sin tarjeta de crédito'
      ],
      highlighted: false,
      buttonText: 'Comenzar Gratis'
    },
    {
      name: 'Mensual',
      price: '49',
      period: 'por mes',
      description: 'Ideal para proyectos pequeños y medianos',
      features: [
        '10,000 consultas al mes',
        'Soporte prioritario 24/7',
        'Documentación completa',
        'API REST + Webhooks',
        'Panel de analytics',
        'Sin compromiso de permanencia',
        'Facturación automática'
      ],
      highlighted: true,
      buttonText: 'Suscribirme Ahora',
      badge: 'MÁS POPULAR'
    },
    {
      name: 'Anual',
      price: '39',
      period: 'por mes (facturado anualmente)',
      description: 'Mejor precio para empresas',
      features: [
        '15,000 consultas al mes',
        'Soporte VIP prioritario',
        'Documentación + Onboarding',
        'API REST + Webhooks + SDK',
        'Panel analytics avanzado',
        '2 meses gratis (ahorra $98)',
        'Acceso anticipado a features',
        'Consultor dedicado'
      ],
      highlighted: false,
      buttonText: 'Obtener Descuento',
      badge: 'AHORRA 20%'
    }
  ];

  ngAfterViewInit() {
    console.log('🎯 Pricing loaded. Plans:', this.plans.length);
    console.log('📦 Plans data:', this.plans);

    if (!isPlatformBrowser(this.platformId)) return;

    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    setTimeout(() => {
      console.log('🎬 Starting animations...');

      this.animateTypingTitle();

      // Descripción con fade suave
      gsap.fromTo('.pricing-header p',
        {
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.pricing-section',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Cards con animación más suave y visible
      gsap.fromTo('.pricing-card',
        {
          opacity: 0,
          y: 60,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.pricing-cards',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Efecto hover para las cards con GSAP
      const cards = document.querySelectorAll('.pricing-card');
      console.log('🃏 Cards found:', cards.length);

      cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -12,
            scale: 1.02,
            boxShadow: '0 25px 50px rgba(102, 126, 234, 0.25)',
            duration: 0.4,
            ease: 'power2.out'
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            duration: 0.4,
            ease: 'power2.out'
          });
        });
      });

      // Pulso sutil para la card destacada
      gsap.to('.pricing-card.highlighted', {
        boxShadow: '0 15px 40px rgba(102, 126, 234, 0.35)',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Features con animación de entrada
      gsap.fromTo('.feature-item',
        {
          opacity: 0,
          x: -15
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.pricing-cards',
            start: 'top 70%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Badge con rotación
      gsap.fromTo('.badge',
        {
          opacity: 0,
          scale: 0,
          rotation: -180
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 45,
          duration: 0.5,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.pricing-cards',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    }, 100);
  }

  private animateTypingTitle() {
    const gsap = this.gsapService.getGsap();
    const ScrollTrigger = this.gsapService.getScrollTrigger();
    if (!gsap || !ScrollTrigger) return;

    const title = document.querySelector('.pricing-header h2') as HTMLElement;
    if (!title) return;

    const text = title.textContent || '';
    if (!text) return;

    // Limpiar el título
    title.innerHTML = '';

    // Crear un span por cada letra
    const spans: HTMLSpanElement[] = [];
    text.split('').forEach(char => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      title.appendChild(span);
      spans.push(span);
    });

    // Animar con GSAP
    gsap.to(spans, {
      opacity: 1,
      duration: 0.03,
      stagger: 0.03,
      ease: 'none',
      scrollTrigger: {
        trigger: '.pricing-section',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    });
  }
}
