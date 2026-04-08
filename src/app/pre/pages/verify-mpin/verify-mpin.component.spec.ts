import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyMpinComponent } from './verify-mpin.component';

describe('VerifyMpinComponent', () => {
  let component: VerifyMpinComponent;
  let fixture: ComponentFixture<VerifyMpinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VerifyMpinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerifyMpinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
