import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignGroupCisSbComponent } from './campaign-group-cis-sb.component';

describe('CampaignGroupCisSbComponent', () => {
  let component: CampaignGroupCisSbComponent;
  let fixture: ComponentFixture<CampaignGroupCisSbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignGroupCisSbComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignGroupCisSbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
