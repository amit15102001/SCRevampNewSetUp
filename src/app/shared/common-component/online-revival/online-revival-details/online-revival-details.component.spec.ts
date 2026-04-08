import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineRevivalDetailsComponent } from './online-revival-details.component';

describe('OnlineRevivalDetailsComponent', () => {
  let component: OnlineRevivalDetailsComponent;
  let fixture: ComponentFixture<OnlineRevivalDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnlineRevivalDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineRevivalDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
