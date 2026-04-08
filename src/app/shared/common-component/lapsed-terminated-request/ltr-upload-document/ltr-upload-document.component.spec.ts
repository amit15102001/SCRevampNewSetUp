import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LtrUploadDocumentComponent } from './ltr-upload-document.component';

describe('LtrUploadDocumentComponent', () => {
  let component: LtrUploadDocumentComponent;
  let fixture: ComponentFixture<LtrUploadDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LtrUploadDocumentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LtrUploadDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
