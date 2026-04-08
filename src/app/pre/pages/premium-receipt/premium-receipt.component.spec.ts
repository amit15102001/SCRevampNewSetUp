import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumReceiptComponent } from './premium-receipt.component';

describe('PremiumReceiptComponent', () => {
  let component: PremiumReceiptComponent;
  let fixture: ComponentFixture<PremiumReceiptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumReceiptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumReceiptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
