import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignOnlineRevivalComponent } from './campaign-online-revival.component';

describe('CampaignOnlineRevivalComponent', () => {
  let component: CampaignOnlineRevivalComponent;
  let fixture: ComponentFixture<CampaignOnlineRevivalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignOnlineRevivalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignOnlineRevivalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
