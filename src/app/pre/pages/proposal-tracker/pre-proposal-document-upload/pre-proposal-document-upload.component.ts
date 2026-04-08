import { Component, OnInit } from '@angular/core';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePreComponent } from '../../base-pre/base-pre.component';

@Component({
  selector: 'app-pre-proposal-document-upload',
  standalone: false,
  templateUrl: './pre-proposal-document-upload.component.html',
  styleUrl: './pre-proposal-document-upload.component.scss',
})
export class PreProposalDocumentUploadComponent  extends BasePreComponent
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
