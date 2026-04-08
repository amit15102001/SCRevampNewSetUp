import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolCalculatorSharedComponent } from './tool-calculator-shared.component';

describe('ToolCalculatorSharedComponent', () => {
  let component: ToolCalculatorSharedComponent;
  let fixture: ComponentFixture<ToolCalculatorSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolCalculatorSharedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolCalculatorSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
