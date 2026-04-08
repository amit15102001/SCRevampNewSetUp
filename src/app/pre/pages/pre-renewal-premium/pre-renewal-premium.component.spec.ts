import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreRenewalPremiumComponent } from './pre-renewal-premium.component';

describe('PreRenewalPremiumComponent', () => {
  let component: PreRenewalPremiumComponent;
  let fixture: ComponentFixture<PreRenewalPremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreRenewalPremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreRenewalPremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
