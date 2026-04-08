import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BonusDetailsSComponent } from './bonus-details-s.component';

describe('BonusDetailsSComponent', () => {
  let component: BonusDetailsSComponent;
  let fixture: ComponentFixture<BonusDetailsSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BonusDetailsSComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BonusDetailsSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
