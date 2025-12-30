import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { PresentacionComponent } from './pages/presentacion/presentacion.component';
import { NegocioComponent } from './pages/negocio/negocio.component';
import { VideoPublicitarioComponent } from './pages/video-publicitario/video-publicitario.component';
import { PricingComponent } from './pages/pricing/pricing.component';
import { FooterComponent } from './components/footer/footer.component';
import { SmoothScrollService } from './services/smooth-scroll.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, PresentacionComponent, NegocioComponent, VideoPublicitarioComponent, PricingComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'torito-app-copia';
  private smoothScrollService = inject(SmoothScrollService);

  ngOnInit() {
    this.smoothScrollService.init();
  }

  ngOnDestroy() {
    this.smoothScrollService.destroy();
  }
}
