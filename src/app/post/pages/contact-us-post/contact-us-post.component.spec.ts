import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactUsPostComponent } from './contact-us-post.component';

describe('ContactUsPostComponent', () => {
  let component: ContactUsPostComponent;
  let fixture: ComponentFixture<ContactUsPostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactUsPostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactUsPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
