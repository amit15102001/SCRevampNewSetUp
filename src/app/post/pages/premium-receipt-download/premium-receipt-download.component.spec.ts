import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumReceiptDownloadComponent } from './premium-receipt-download.component';

describe('PremiumReceiptDownloadComponent', () => {
  let component: PremiumReceiptDownloadComponent;
  let fixture: ComponentFixture<PremiumReceiptDownloadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumReceiptDownloadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumReceiptDownloadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
