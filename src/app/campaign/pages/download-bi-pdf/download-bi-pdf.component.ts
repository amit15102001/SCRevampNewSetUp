import { Component, ViewChild } from '@angular/core';
import { BaseCampaignComponent } from '../base-campaign/base-campaign.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { DownloadBiPdfService } from './download-bi-pdf.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';

@Component({
  selector: 'app-download-bi-pdf',
  standalone: false,
  templateUrl: './download-bi-pdf.component.html',
  styleUrl: './download-bi-pdf.component.scss',
})
export class DownloadBiPdfComponent extends BaseCampaignComponent {

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  showMobileField: boolean = false;
  proposalNumber: any
  DOB: any
  errMsg: any

  constructor(private biService: DownloadBiPdfService,
    private stringService: StringConstantService,
    private pdfService: PdfServiceService) {
    super();
  }

  onClickDownload() {
    if (!this.validateInputs()) return;

    this.biService.getBIPDF(this.proposalNumber, this.DOB).subscribe((response) => {

      var data = Object.values(response)[0];
      if (
        data == 0 ||
        data == undefined ||
        data == null ||
        data == ""
      ) {
        this.displayPopUp.showPopUp(this.stringService.noBiPdfErr);
      } else if (data == 1) {
        this.displayPopUp.showPopUp(this.stringService.checkDetBI);
      } else {
        this.pdfService.downloadPDF(data, `${this.proposalNumber}_BI`);
      }
    });
  }

  validateInputs() {
    if (this.proposalNumber?.trim() == '' || this.proposalNumber == undefined || this.proposalNumber == null) {
      this.errMsg = this.stringService.noProposalErr;
      return false;
    } else if (this.DOB?.trim() == '' || this.DOB == undefined) {
      this.errMsg = this.stringService.noDOBErr;
      return false;
    } else {
      this.errMsg = ''
      return true;
    }
  }
}
