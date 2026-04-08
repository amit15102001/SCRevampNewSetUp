import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyInputWithDobComponent } from './policy-input-with-dob.component';

describe('PolicyInputWithDobComponent', () => {
  let component: PolicyInputWithDobComponent;
  let fixture: ComponentFixture<PolicyInputWithDobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyInputWithDobComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyInputWithDobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
