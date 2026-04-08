import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BonusDetailsComponent } from './bonus-details.component';

describe('BonusDetailsComponent', () => {
  let component: BonusDetailsComponent;
  let fixture: ComponentFixture<BonusDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BonusDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BonusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
