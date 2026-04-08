import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitStatementComponent } from './unit-statement.component';

describe('UnitStatementComponent', () => {
  let component: UnitStatementComponent;
  let fixture: ComponentFixture<UnitStatementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UnitStatementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
