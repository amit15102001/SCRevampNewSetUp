import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreProposalTrackerInputComponent } from './pre-proposal-tracker-input.component';

describe('PreProposalTrackerInputComponent', () => {
  let component: PreProposalTrackerInputComponent;
  let fixture: ComponentFixture<PreProposalTrackerInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreProposalTrackerInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreProposalTrackerInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
