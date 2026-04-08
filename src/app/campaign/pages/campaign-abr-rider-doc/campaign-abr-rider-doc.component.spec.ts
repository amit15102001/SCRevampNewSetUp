import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignAbrRiderDocComponent } from './campaign-abr-rider-doc.component';

describe('CampaignAbrRiderDocComponent', () => {
  let component: CampaignAbrRiderDocComponent;
  let fixture: ComponentFixture<CampaignAbrRiderDocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignAbrRiderDocComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignAbrRiderDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
