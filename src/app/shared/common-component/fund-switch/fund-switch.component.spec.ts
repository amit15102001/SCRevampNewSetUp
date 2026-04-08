import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundSwitchComponent } from './fund-switch.component';

describe('FundSwitchComponent', () => {
  let component: FundSwitchComponent;
  let fixture: ComponentFixture<FundSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundSwitchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
