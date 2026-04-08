import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessEmailUpdatedComponent } from './success-email-updated.component';

describe('SuccessEmailUpdatedComponent', () => {
  let component: SuccessEmailUpdatedComponent;
  let fixture: ComponentFixture<SuccessEmailUpdatedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessEmailUpdatedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessEmailUpdatedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
