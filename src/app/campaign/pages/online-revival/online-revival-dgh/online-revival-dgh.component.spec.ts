import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineRevivalDghComponent } from './online-revival-dgh.component';

describe('OnlineRevivalDghComponent', () => {
  let component: OnlineRevivalDghComponent;
  let fixture: ComponentFixture<OnlineRevivalDghComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnlineRevivalDghComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineRevivalDghComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
