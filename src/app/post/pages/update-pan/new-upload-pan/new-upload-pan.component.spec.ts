import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewUploadPanComponent } from './new-upload-pan.component';

describe('NewUploadPanComponent', () => {
  let component: NewUploadPanComponent;
  let fixture: ComponentFixture<NewUploadPanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewUploadPanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewUploadPanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
