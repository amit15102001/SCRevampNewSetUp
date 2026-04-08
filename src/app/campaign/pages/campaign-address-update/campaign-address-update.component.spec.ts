import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignAddressUpdateComponent } from './campaign-address-update.component';

describe('CampaignAddressUpdateComponent', () => {
  let component: CampaignAddressUpdateComponent;
  let fixture: ComponentFixture<CampaignAddressUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignAddressUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignAddressUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
