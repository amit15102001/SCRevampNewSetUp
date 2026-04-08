import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignFrequencyChangeComponent } from './campaign-frequency-change.component';

describe('CampaignFrequencyChangeComponent', () => {
  let component: CampaignFrequencyChangeComponent;
  let fixture: ComponentFixture<CampaignFrequencyChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignFrequencyChangeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignFrequencyChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
