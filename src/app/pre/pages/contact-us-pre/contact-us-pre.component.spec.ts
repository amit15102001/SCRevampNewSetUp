import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactUsPreComponent } from './contact-us-pre.component';

describe('ContactUsPreComponent', () => {
  let component: ContactUsPreComponent;
  let fixture: ComponentFixture<ContactUsPreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactUsPreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactUsPreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
