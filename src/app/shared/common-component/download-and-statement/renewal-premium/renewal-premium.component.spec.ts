import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewalPremiumComponent } from './renewal-premium.component';

describe('RenewalPremiumComponent', () => {
  let component: RenewalPremiumComponent;
  let fixture: ComponentFixture<RenewalPremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RenewalPremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewalPremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
