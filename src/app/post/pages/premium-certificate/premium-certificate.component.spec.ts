import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumCertificateComponent } from './premium-certificate.component';

describe('PremiumCertificateComponent', () => {
  let component: PremiumCertificateComponent;
  let fixture: ComponentFixture<PremiumCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumCertificateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
