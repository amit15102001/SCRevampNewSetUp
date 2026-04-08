import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignCkycCreationComponent } from './campaign-ckyc-creation.component';

describe('CampaignCkycCreationComponent', () => {
  let component: CampaignCkycCreationComponent;
  let fixture: ComponentFixture<CampaignCkycCreationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignCkycCreationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignCkycCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
