import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackLoanDetailsComponent } from './track-loan-details.component';

describe('TrackLoanDetailsComponent', () => {
  let component: TrackLoanDetailsComponent;
  let fixture: ComponentFixture<TrackLoanDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TrackLoanDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackLoanDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
