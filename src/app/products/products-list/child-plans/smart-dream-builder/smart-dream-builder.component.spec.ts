import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartDreamBuilderComponent } from './smart-dream-builder.component';

describe('SmartDreamBuilderComponent', () => {
  let component: SmartDreamBuilderComponent;
  let fixture: ComponentFixture<SmartDreamBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartDreamBuilderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartDreamBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
