import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-ltr-request',
  standalone: false,
  templateUrl: './ltr-request.component.html',
  styleUrl: './ltr-request.component.scss',
})
export class LtrRequestComponent {
  personalDatails: any = {};
  policyType: any = 'PolicyData';
  policyNumber: any;
  loginType = 'post';
  dob: any;
  pageName: string = '';
  policies: any;
  selectedPolicy: any;
  uinno: any;
  isShow: boolean = false;
  showSuccess: boolean = false;
  personalData: any;
  policyData: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private stringsService: StringConstantService,
  ) { }

  ngOnInit() {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData('post');
    // this.dob = moment(data.HOLDERPERSONDOB).format('YYYY-MM-DD');
    this.dob = data.HOLDERPERSONDOB;


    // this.getData()
  }
  getData() {
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(this.policyType, this.policyNumber, 'post', this.dob)
        .then(async (response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ''
          ) {
            this.policyData = {
              custMobile: response.mobile,
              customerEmail: response.data,
              customerID: response.otherData.HOLDERID,
              customerName: '',
              policyNumber: response.otherData.POLICYNUMBER,
              dob: response.otherData.HOLDERPERSONDOB,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: response.otherData.STATUS,
              policyType: response.otherData.POLICYTYPE,
              policySubType: response.otherData.POLICYTYPESUB,

              otp: '',
            };
            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };

            console.log('personalDatails are', this.policyData);
          }
        });
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    console.log(policy);
    if (policy.policyNumber !== undefined) {
      var status = policy.status;
      if (status.toUpperCase().includes("LAPSE")) {
        // this.showLTRAllDiv = true;
        this.getData();

      } else {
        // this.showLTRAllDiv = false;
        this.displayPopUpComponent.showPopUp(this.stringsService.policyNotEligibleMsg);
      }
    }
  }
}
