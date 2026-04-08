import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolsAndCalculatorsComponent } from './tools-and-calculators.component';

describe('ToolsAndCalculatorsComponent', () => {
  let component: ToolsAndCalculatorsComponent;
  let fixture: ComponentFixture<ToolsAndCalculatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToolsAndCalculatorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolsAndCalculatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
