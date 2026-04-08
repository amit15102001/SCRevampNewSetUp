import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreProposalDocumentUploadComponent } from './pre-proposal-document-upload.component';

describe('PreProposalDocumentUploadComponent', () => {
  let component: PreProposalDocumentUploadComponent;
  let fixture: ComponentFixture<PreProposalDocumentUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreProposalDocumentUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreProposalDocumentUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
