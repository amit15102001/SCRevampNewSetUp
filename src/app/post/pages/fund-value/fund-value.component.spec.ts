import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundValueComponent } from './fund-value.component';

describe('FundValueComponent', () => {
  let component: FundValueComponent;
  let fixture: ComponentFixture<FundValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
