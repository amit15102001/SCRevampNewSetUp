import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProposalTrackerComponent } from './proposal-tracker.component';

describe('ProposalTrackerComponent', () => {
  let component: ProposalTrackerComponent;
  let fixture: ComponentFixture<ProposalTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProposalTrackerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProposalTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
