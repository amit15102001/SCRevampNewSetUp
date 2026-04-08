import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignRegionalCisComponent } from './campaign-regional-cis.component';

describe('CampaignRegionalCisComponent', () => {
  let component: CampaignRegionalCisComponent;
  let fixture: ComponentFixture<CampaignRegionalCisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignRegionalCisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignRegionalCisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
