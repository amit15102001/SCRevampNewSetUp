import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignUpdatePanComponent } from './campaign-update-pan.component';

describe('CampaignUpdatePanComponent', () => {
  let component: CampaignUpdatePanComponent;
  let fixture: ComponentFixture<CampaignUpdatePanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignUpdatePanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignUpdatePanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
