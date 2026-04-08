import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreProposalTrackerComponent } from './pre-proposal-tracker.component';

describe('PreProposalTrackerComponent', () => {
  let component: PreProposalTrackerComponent;
  let fixture: ComponentFixture<PreProposalTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreProposalTrackerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreProposalTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
