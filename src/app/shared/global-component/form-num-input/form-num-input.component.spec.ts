import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormNumInputComponent } from './form-num-input.component';

describe('FormNumInputComponent', () => {
  let component: FormNumInputComponent;
  let fixture: ComponentFixture<FormNumInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormNumInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormNumInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
