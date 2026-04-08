import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineRevivalComponent } from './online-revival.component';

describe('OnlineRevivalComponent', () => {
  let component: OnlineRevivalComponent;
  let fixture: ComponentFixture<OnlineRevivalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnlineRevivalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineRevivalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
