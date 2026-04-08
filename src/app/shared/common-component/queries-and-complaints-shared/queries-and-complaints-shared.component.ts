import { Component, ElementRef, Input, QueryList, ViewChild, ViewChildren, signal } from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { FeedbackService } from '../../services/feedback/feedback.service';
import { Router } from '@angular/router';
import { PolicyService } from '../../services/user-policies/policy.service';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-queries-and-complaints-shared',
  standalone: false,
  templateUrl: './queries-and-complaints-shared.component.html',
  styleUrl: './queries-and-complaints-shared.component.scss',
})
export class QueriesAndComplaintsSharedComponent {

  @ViewChild(DisplayPopUpComponent)
  displayPopupComponent!: DisplayPopUpComponent;

  @ViewChild('otpModal')
  otpModal!: ElementRef;

  @ViewChild('otpPopup')
  otpPopup!: any;

  @ViewChildren('otpInput')
  otpInputs!: QueryList<ElementRef>;

  @Input() loginType: 'post';
  @Input() pageName: string = "";

  category: string = "Queries from Smart Care";
  policyNumberSelectId: string = "";
  description: string = "";

  policies: any[] = [];
  isPolicyInvalid: boolean = false;
  srNo: string = "";
  isAgreed: boolean = true;

  allowedPattern = /^[a-zA-Z0-9\ .,]*$/;

  otpValue: any;
  private bsModal!: Modal;

  constructor(
    private policyService: PolicyService,
    private stringConstantService: StringConstantService,
    private feedbackService: FeedbackService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getPolicies();
  }

  ngAfterViewInit(): void {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }

  getPolicies() {
    this.policyService.getAllPolicies(this.pageName, this.loginType)
      .then((policies: any) => {
        this.policies = policies || [];
      })
      .catch(err => {
        console.error('Failed to load policies', err);
        this.policies = [];
      });
  }

  getSelectedPolicyData() {
    if (!this.policyNumberSelectId || this.policyNumberSelectId === "Select Policy Number") {
      this.isPolicyInvalid = true;
      return {};
    } else {
      this.isPolicyInvalid = false;
      const policyData = this.policies.filter(
        p => p.policyNumber === this.policyNumberSelectId
      );
      return policyData.length > 0 ? policyData[0] : {};
    }
  }

  generateOTP = async (): Promise<void> => {
    if (!this.isFormValid()) {
      return;
    }
    this.otpPopup.openModal({
      logintype: 'post',
      otptype: 'global',
      policynumber: this.policyNumberSelectId || sessionStorage.getItem('loginBy'),
    });
  };

  onOtpResult(event: { success: boolean; otp?: string }): void {
    if (event.success) {
      this.otpValue = event.otp;
      this.submitQuery();
    }
  }

  isFormValid(): boolean {
    const inputData = this.getSelectedPolicyData();

    if (!this.category) {
      this.displayPopupComponent.showPopUp("Kindly Select Category");
      return false;
    }

    if (!inputData.policyNumber) {
      this.displayPopupComponent.showPopUp(
        this.stringConstantService.inValidPolicyPreErr
      );
      return false;
    }

    if (!this.description || this.description.trim().length < 5) {
      this.displayPopupComponent.showPopUp(
        this.stringConstantService.returnEnterValidErrMsg("Description")
      );
      return false;
    }

    if (!this.isAgreed) {
      this.displayPopupComponent.showPopUp("Please agree checkbox");
      return false;
    }

    return true;
  }

  submitQuery() {
    if (!this.isFormValid()) {
      return;
    }
    const inputData = this.getSelectedPolicyData();
    const queryData = {
      appRate: this.category,
      commentsId: this.description,
      policyNumber: inputData.policyNumber
    };

    this.feedbackService.saveFeedbackCRM(queryData, this.loginType)
      .then((response: any) => {
        if (response !== null && response.data !== undefined && response.data !== 0 && response.data !== '0') {
          this.srNo = response.data;
          // this.serviceRequestService.SRNumber = response.toString();
          this.displayPopupComponent.buttonName = "Track Now";
          this.displayPopupComponent.showPopUp(
            `Your Service Request number for the reported issue is - <span class="font-weight-bold">
            ${response.data}</span><br/>
            You can track your reported issues anytime at Track Your Service Request<br/>
            `,
            this.navigateToPolicyTracker,
          );
        } else {
          this.displayPopupComponent.showPopUp("Something went wrong");
        }
      })
      .catch(() => {
        this.displayPopupComponent.showPopUp("Something went wrong");
      });
  }

  resetForm() {
    this.category = "Queries from Smart Care";
    this.policyNumberSelectId = "";
    this.description = "";

    this.isPolicyInvalid = false;

    this.srNo = "";
  }

  // onInputKeyup(event: any) {
  //   const value = event.target.value;
  //   if (!this.allowedPattern.test(value)) {
  //     event.target.value = value.replace(/[^a-zA-Z0-9\ .,]/g, "");
  //     this.description = event.target.value;
  //   }
  // }

  onInputKeyup(event: any) {
    let value = event.target.value;

    // Remove invalid characters
    value = value.replace(/[^a-zA-Z0-9 .,]/g, '');

    // Remove leading spaces
    value = value.replace(/^\s+/g, '');

    // Replace multiple spaces with single space
    value = value.replace(/\s{2,}/g, ' ');

    // (Optional) Remove space before dot or comma
    value = value.replace(/\s+([.,])/g, '$1');

    event.target.value = value;
    this.description = value;
  }

  navigateToPolicyTracker = () => {
    this.router.navigate(["/post/track-your-service-request"], {
      state: { srNo: this.srNo },
    });
  };
}
