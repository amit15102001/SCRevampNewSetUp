import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanUpgradeComponent } from './loan-upgrade.component';

describe('LoanUpgradeComponent', () => {
  let component: LoanUpgradeComponent;
  let fixture: ComponentFixture<LoanUpgradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanUpgradeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanUpgradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
