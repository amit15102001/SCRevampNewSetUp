import { Component, OnInit } from '@angular/core';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePreComponent } from '../../base-pre/base-pre.component';

@Component({
  selector: 'app-pre-proposal-tracking',
  standalone: false,
  templateUrl: './pre-proposal-tracking.component.html',
  styleUrl: './pre-proposal-tracking.component.scss',
})
export class PreProposalTrackingComponent extends BasePreComponent
implements OnInit {
  proposalTrackerData: any = {};

  constructor(private sessionStorageService: SessionStorageService) {
    super();
  }

  override ngOnInit(): void {
    this.proposalTrackerData =
      this.sessionStorageService.getProposalTrackerData();
  }

}
