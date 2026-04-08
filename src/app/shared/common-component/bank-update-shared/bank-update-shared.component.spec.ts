import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankUpdateSharedComponent } from './bank-update-shared.component';

describe('BankUpdateSharedComponent', () => {
  let component: BankUpdateSharedComponent;
  let fixture: ComponentFixture<BankUpdateSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BankUpdateSharedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankUpdateSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
