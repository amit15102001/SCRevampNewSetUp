import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetireSmartComponent } from './retire-smart.component';

describe('RetireSmartComponent', () => {
  let component: RetireSmartComponent;
  let fixture: ComponentFixture<RetireSmartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RetireSmartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetireSmartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
