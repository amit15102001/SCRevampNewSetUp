import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDematRematComponent } from './campaign-demat-remat.component';

describe('CampaignDematRematComponent', () => {
  let component: CampaignDematRematComponent;
  let fixture: ComponentFixture<CampaignDematRematComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignDematRematComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignDematRematComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
