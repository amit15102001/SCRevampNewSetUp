import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProposalDocumentUploadComponent } from './proposal-document-upload.component';

describe('ProposalDocumentUploadComponent', () => {
  let component: ProposalDocumentUploadComponent;
  let fixture: ComponentFixture<ProposalDocumentUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProposalDocumentUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProposalDocumentUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
