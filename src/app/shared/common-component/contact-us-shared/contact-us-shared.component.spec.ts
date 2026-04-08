import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactUsSharedComponent } from './contact-us-shared.component';

describe('ContactUsSharedComponent', () => {
  let component: ContactUsSharedComponent;
  let fixture: ComponentFixture<ContactUsSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactUsSharedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactUsSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
