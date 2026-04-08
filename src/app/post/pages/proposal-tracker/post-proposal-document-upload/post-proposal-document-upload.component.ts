import { Component, OnInit } from '@angular/core';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePostComponent } from '../../base-post/base-post.component';

@Component({
  selector: 'app-post-proposal-document-upload',
  standalone: false,
  templateUrl: './post-proposal-document-upload.component.html',
  styleUrl: './post-proposal-document-upload.component.scss',
})
export class PostProposalDocumentUploadComponent  extends BasePostComponent
implements OnInit {
  proposalTrackerData: any;

  constructor(private sessionStorageService: SessionStorageService) {
    super();
  }

  override ngOnInit(): void {
    this.proposalTrackerData = {
      customerMobile: this.sessionStorageService.getCustomerMobile(),
      customerEmail: this.sessionStorageService.getCustomerEmail(),
      dob: "",
      customerId: this.sessionStorageService.getCustomerId(),
    };
  }

}
