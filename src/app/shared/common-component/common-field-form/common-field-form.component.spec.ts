import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonFieldFormComponent } from './common-field-form.component';

describe('CommonFieldFormComponent', () => {
  let component: CommonFieldFormComponent;
  let fixture: ComponentFixture<CommonFieldFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CommonFieldFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonFieldFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
