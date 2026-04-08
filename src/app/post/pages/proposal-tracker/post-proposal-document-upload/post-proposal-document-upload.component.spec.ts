import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostProposalDocumentUploadComponent } from './post-proposal-document-upload.component';

describe('PostProposalDocumentUploadComponent', () => {
  let component: PostProposalDocumentUploadComponent;
  let fixture: ComponentFixture<PostProposalDocumentUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostProposalDocumentUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostProposalDocumentUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
