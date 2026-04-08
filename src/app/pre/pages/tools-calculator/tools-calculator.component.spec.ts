import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolsCalculatorComponent } from './tools-calculator.component';

describe('ToolsCalculatorComponent', () => {
  let component: ToolsCalculatorComponent;
  let fixture: ComponentFixture<ToolsCalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolsCalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolsCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
