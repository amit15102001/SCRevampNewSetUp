import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignSurrenderQuoteComponent } from './campaign-surrender-quote.component';

describe('CampaignSurrenderQuoteComponent', () => {
  let component: CampaignSurrenderQuoteComponent;
  let fixture: ComponentFixture<CampaignSurrenderQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignSurrenderQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignSurrenderQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
