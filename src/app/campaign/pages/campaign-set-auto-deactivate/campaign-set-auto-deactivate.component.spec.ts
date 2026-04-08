import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignSetAutoDeactivateComponent } from './campaign-set-auto-deactivate.component';

describe('CampaignSetAutoDeactivateComponent', () => {
  let component: CampaignSetAutoDeactivateComponent;
  let fixture: ComponentFixture<CampaignSetAutoDeactivateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignSetAutoDeactivateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignSetAutoDeactivateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
