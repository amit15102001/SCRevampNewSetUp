import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEmailUpdateComponent } from './new-email-update.component';

describe('NewEmailUpdateComponent', () => {
  let component: NewEmailUpdateComponent;
  let fixture: ComponentFixture<NewEmailUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewEmailUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewEmailUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
