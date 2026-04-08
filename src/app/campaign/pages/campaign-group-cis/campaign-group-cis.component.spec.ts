import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignGroupCisComponent } from './campaign-group-cis.component';

describe('CampaignGroupCisComponent', () => {
  let component: CampaignGroupCisComponent;
  let fixture: ComponentFixture<CampaignGroupCisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignGroupCisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignGroupCisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
