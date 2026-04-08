import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreTrackLoanComponent } from './pre-track-loan.component';

describe('PreTrackLoanComponent', () => {
  let component: PreTrackLoanComponent;
  let fixture: ComponentFixture<PreTrackLoanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreTrackLoanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreTrackLoanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
