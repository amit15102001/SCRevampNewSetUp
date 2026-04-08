import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
  ViewEncapsulation,
} from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import moment from "moment";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { StringConstantService } from "../../../shared/app-string/string-constant.service";
import { DematRematService } from "../../../shared/services/demat-remat/demat-remat.service";
import { RouteParamsService } from "../../../shared/services/route-params/route-params.service";
import { DisplayPopUpComponent } from "../../../shared/global-component/display-pop-up/display-pop-up.component";
import { PolicyInputWithDobComponent } from "../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component";
import { EInsuranceInputComponent } from "../../../shared/common-component/einsurance-input/einsurance-input.component";

@Component({
  selector: 'app-campaign-demat-remat',
  standalone: false,
  templateUrl: './campaign-demat-remat.component.html',
  styleUrl: './campaign-demat-remat.component.scss',
})
export class CampaignDematRematComponent {
  isOTPSent = false;
  isOTPVerified = false;
  otp:any;
  DOB!: string;
  personalDatails: any = {};
  policyProposalNumber: any;
  policyNumber: any;
  dematType = "Y";
  isFormDisabled = false;
  openLoginType: any = "open";
  selectedTab: String = 'Demat';
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(EInsuranceInputComponent)
  eInsuranceInputComponent: EInsuranceInputComponent;
  @ViewChild(PolicyInputWithDobComponent)
  policyInputWithDobComponent: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  constructor(
    private apiService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private dematRematService: DematRematService,
    private route: ActivatedRoute,
    public routerParamsService: RouteParamsService,
  ) {}

  ngOnInit(): void {}

  setSelectedTab(tab: string) {
    this.selectedTab = tab;
    if(this.selectedTab == ''){
      this.dematType = "Y";
    }else if(this.selectedTab == ''){
      this.dematType = "N";
    }
  }

  onClickGenerateOTP = () => {
    const validationData = this.policyInputWithDobComponent.getData();
    if (!this.policyInputWithDobComponent.validateInputs()) return;

    const validateEInsurance =
      this.eInsuranceInputComponent.eInsuranceValidation();
    if (!validateEInsurance) return;

    this.otpPopup.openModal({
      logintype: this.openLoginType,
      otptype: 'global',
      policynumber: validationData.policyNumber,
      dob: validationData.dob,
    })
  };

  async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.isOTPSent = true;
      this.otp = event.otp
      this.policyProposalNumber = event.userdata?.otherData?.POLICYPROPOSALNUMBER;
      this.uploadDematRematStatus();
    } else {
      this.isOTPSent = false;
      console.log('OTP validation failed');
    }
  }

  onPolicyNumberChange = (event: any): void => {
    this.isOTPSent = false;
  };

  uploadDematRematStatus() {
    this.dematRematService
      .saveDematRematRequest(
        this.policyProposalNumber,
        this.dematType,
        this.eInsuranceInputComponent.eInsuranceAcInputId,
        this.openLoginType,
      )
      .then((dematRematResponse) => {
        this.displayPopUpComponent.showPopUp(dematRematResponse);
      });
  }
}
