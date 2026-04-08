import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackLoanStatusComponent } from './track-loan-status.component';

describe('TrackLoanStatusComponent', () => {
  let component: TrackLoanStatusComponent;
  let fixture: ComponentFixture<TrackLoanStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TrackLoanStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackLoanStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
