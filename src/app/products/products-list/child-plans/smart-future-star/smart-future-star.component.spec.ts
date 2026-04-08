import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartFutureStarComponent } from './smart-future-star.component';

describe('SmartFutureStarComponent', () => {
  let component: SmartFutureStarComponent;
  let fixture: ComponentFixture<SmartFutureStarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartFutureStarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartFutureStarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
