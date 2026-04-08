import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProposalTrackingComponent } from './proposal-tracking.component';

describe('ProposalTrackingComponent', () => {
  let component: ProposalTrackingComponent;
  let fixture: ComponentFixture<ProposalTrackingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProposalTrackingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProposalTrackingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
