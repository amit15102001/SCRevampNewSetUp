import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundSwitchNextComponent } from './fund-switch-next.component';

describe('FundSwitchNextComponent', () => {
  let component: FundSwitchNextComponent;
  let fixture: ComponentFixture<FundSwitchNextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundSwitchNextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundSwitchNextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
