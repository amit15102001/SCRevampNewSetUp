import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumCertificateSuccessComponent } from './premium-certificate-success.component';

describe('PremiumCertificateSuccessComponent', () => {
  let component: PremiumCertificateSuccessComponent;
  let fixture: ComponentFixture<PremiumCertificateSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumCertificateSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumCertificateSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
