import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TdsCertificateDetailsComponent } from './tds-certificate-details.component';

describe('TdsCertificateDetailsComponent', () => {
  let component: TdsCertificateDetailsComponent;
  let fixture: ComponentFixture<TdsCertificateDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TdsCertificateDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TdsCertificateDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
