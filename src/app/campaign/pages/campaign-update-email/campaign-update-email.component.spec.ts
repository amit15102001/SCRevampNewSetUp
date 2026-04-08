import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignUpdateEmailComponent } from './campaign-update-email.component';

describe('CampaignUpdateEmailComponent', () => {
  let component: CampaignUpdateEmailComponent;
  let fixture: ComponentFixture<CampaignUpdateEmailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignUpdateEmailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignUpdateEmailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
