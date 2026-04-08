import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoePolicyValidationComponent } from './coe-policy-validation.component';

describe('CoePolicyValidationComponent', () => {
  let component: CoePolicyValidationComponent;
  let fixture: ComponentFixture<CoePolicyValidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CoePolicyValidationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoePolicyValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
