import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreProposalListPageComponent } from './pre-proposal-list-page.component';

describe('PreProposalListPageComponent', () => {
  let component: PreProposalListPageComponent;
  let fixture: ComponentFixture<PreProposalListPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreProposalListPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreProposalListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
