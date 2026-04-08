import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailUpadateSuccessComponent } from './email-upadate-success.component';

describe('EmailUpadateSuccessComponent', () => {
  let component: EmailUpadateSuccessComponent;
  let fixture: ComponentFixture<EmailUpadateSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmailUpadateSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailUpadateSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
