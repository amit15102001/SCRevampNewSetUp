import { Component, OnInit } from '@angular/core';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePostComponent } from '../../base-post/base-post.component';


@Component({
  selector: 'app-post-proposal-tracking',
  standalone: false,
  templateUrl: './post-proposal-tracking.component.html',
  styleUrl: './post-proposal-tracking.component.scss',
})
export class PostProposalTrackingComponent   extends BasePostComponent implements OnInit
{
  proposalTrackerData: any;

  constructor(private sessionStorageService: SessionStorageService) {
    super();
  }

  override ngOnInit(): void {
    this.proposalTrackerData = {
      customerMobile: this.sessionStorageService.getCustomerMobile(),
      customerEmail: this.sessionStorageService.getCustomerEmail(),
      dob: this.sessionStorageService.getCustomerDOB(),
      customerId: this.sessionStorageService.getCustomerId(),
    };
  }
}
