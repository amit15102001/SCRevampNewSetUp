import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostProposalTrackingComponent } from './post-proposal-tracking.component';

describe('PostProposalTrackingComponent', () => {
  let component: PostProposalTrackingComponent;
  let fixture: ComponentFixture<PostProposalTrackingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostProposalTrackingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostProposalTrackingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
