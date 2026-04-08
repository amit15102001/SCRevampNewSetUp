import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundSwitchPostComponent } from './fund-switch-post.component';

describe('FundSwitchPostComponent', () => {
  let component: FundSwitchPostComponent;
  let fixture: ComponentFixture<FundSwitchPostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundSwitchPostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundSwitchPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
