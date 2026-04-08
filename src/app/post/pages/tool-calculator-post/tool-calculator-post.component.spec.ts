import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolCalculatorPostComponent } from './tool-calculator-post.component';

describe('ToolCalculatorPostComponent', () => {
  let component: ToolCalculatorPostComponent;
  let fixture: ComponentFixture<ToolCalculatorPostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolCalculatorPostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolCalculatorPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
