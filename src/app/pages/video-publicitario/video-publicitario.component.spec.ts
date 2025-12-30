import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoPublicitarioComponent } from './video-publicitario.component';

describe('VideoPublicitarioComponent', () => {
  let component: VideoPublicitarioComponent;
  let fixture: ComponentFixture<VideoPublicitarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoPublicitarioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoPublicitarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
