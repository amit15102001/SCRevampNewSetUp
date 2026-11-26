import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignUpdateContactDetailsComponent } from './campaign-update-contact-details.component';

describe('CampaignUpdateContactDetailsComponent', () => {
  let component: CampaignUpdateContactDetailsComponent;
  let fixture: ComponentFixture<CampaignUpdateContactDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignUpdateContactDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignUpdateContactDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
