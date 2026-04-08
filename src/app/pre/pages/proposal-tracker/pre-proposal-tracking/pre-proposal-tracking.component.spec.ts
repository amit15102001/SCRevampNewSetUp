import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreProposalTrackingComponent } from './pre-proposal-tracking.component';

describe('PreProposalTrackingComponent', () => {
  let component: PreProposalTrackingComponent;
  let fixture: ComponentFixture<PreProposalTrackingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreProposalTrackingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreProposalTrackingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
