import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreDeactivateAutoDebitComponent } from './pre-deactivate-auto-debit.component';

describe('PreDeactivateAutoDebitComponent', () => {
  let component: PreDeactivateAutoDebitComponent;
  let fixture: ComponentFixture<PreDeactivateAutoDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreDeactivateAutoDebitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreDeactivateAutoDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
