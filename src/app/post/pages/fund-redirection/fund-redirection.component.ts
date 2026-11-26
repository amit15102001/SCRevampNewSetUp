import { ChangeDetectorRef, Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { Router } from '@angular/router';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import moment from 'moment';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { FundRedirectionPostservService } from './fund-redirection-postserv.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { FundRedirectionService } from '../../../shared/common-component/fund-redirection/fund-redirection.service';

@Component({
  selector: 'app-fund-redirection',
  standalone: false,
  templateUrl: './fund-redirection.component.html',
  styleUrl: './fund-redirection.component.scss',
})
export class FundRedirectionComponent {

  @Output() showSuccessPage = new EventEmitter<boolean>();
  personalDatails: any = {};
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  daysRemaining: number | null = null;


  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  uinno: any;
  isShow: boolean = false;
  showSuccess: boolean = false;
  productName: any;
  @Output() policyObject = new EventEmitter();
  policyDetails: any = "";
  policyList = new Array();
  isRedirectSwitch = false;
  personalData: any = {};
  policyData: any = { isPolicyObjAvailable: false, polObject: {} };
  Data: any = { policyNumber: '' };
      policynum: any = '';


  isgenerateOTP: boolean = false;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService,
    private fundRedirectionPostService: FundRedirectionPostservService,
    private fundredirection: FundRedirectionService,
    private Router: Router,
    private sessionStorageService: SessionStorageService,
    private stringConstantService: StringConstantService,


  ) { }

  ngOnInit() {
    // this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    this.dob = data.HOLDERPERSONDOB
    this.getData()
    this.personalData.customerMobile =
      this.sessionStorageService.getCustomerMobile();
    this.personalData.customerEmail =
      this.sessionStorageService.getCustomerEmail();


    this.getPoliciesForFundRedirection();
    console.log("this.policyNumber", this.policyNumber);
  }

  // onShowSuccess(event: boolean) {
  //   this.isShow = false;
  //   this.showSuccess = true;
  // }

  onShowSuccess(value: boolean) {
    this.showSuccess = value;
  }
  getData() {
    this.policyNumber = this.policyNumber || sessionStorage.getItem('loginBy');
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyNumber,
          "post",
          this.dob,
        )
        .then(async (response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            const uin$ = this.policydetailsevice
              .getPolicyUIN(this.policyNumber, this.dob, "")!
              .pipe(
                catchError((error) => {
                  console.error("Error fetching UIN:", error);
                  return of(null);
                }),
              );

            const results = await firstValueFrom(
              concat(uin$).pipe(
                toArray(),
                catchError((error) => {
                  console.error("Error in one of the Observables:", error);
                  return of([null, null]);
                }),
              ),
            );
            this.uinno = results[0]?.CustDls?.Table?.UIN;
            this.personalDatails = {
              custMobile: response.mobile,
              customerEmail: response.data,
              customerId: response.otherData.HOLDERID,
              customerName: "",
              policyNumber: response.otherData.POLICYNUMBER,
              dob: response.otherData.HOLDERPERSONDOB,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: response.otherData.STATUS,
              policyType: response.otherData.POLICYTYPE,
              policySubType: response.otherData.POLICYTYPESUB,
              policyuin: this.uinno,
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME
            }
            console.log(this.personalDatails, 'personalDatails')
          }
        });
    }
  }
  // onClick() {
  //   this.router.navigate(['/postLogin/success-payment-frequency']);
  // }
  // onActiveTabChanged(tab: any) {
  //   console.log('Parent got active tab:', tab);
  // }


  onPolicySelect(policy: any) {
     this.policynum = policy.policyNumber;
    // ;
    // if (!this.policyList || this.policyList.length === 0) {
    //   console.warn("Policy list not ready yet");
    //   return;
    // }
    console.log("policy", policy, this.policyList);

    this.policyDetails = this.policyList.find(val => {
      console.log("vvvvvvv", val.POLICYNO, policy.policyNumber);
      return val.POLICYNO === policy.policyNumber;
    });
    console.log("this.policyDetails", this.policyDetails);

    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    if (this.policyDetails?.FUP) {
      this.calculateDaysFromFUP(this.policyDetails.FUP);
    } else {
      this.daysRemaining = null;
    }
    this.getData();
    if (this.policyDetails !== 0) {
      var validationData =
        this.fundredirection.isPolicyEligibleForFundRedirection(
          this.policyDetails,
        );
      console.log("policyDetailspolicyDetails", this.policyDetails)
      console.log("this.policyDetails", this.policyDetails)
      if (!validationData.isValid) {
        this.displayPopUpComponent.showPopUp(validationData.err);
        this.isRedirectSwitch = false;
      }
      const productDetails = this.sessionStorageService.getProductNameandUIN(this.policyDetails?.POLICYNO);

      if (productDetails) {
        this.uinno = productDetails.uinno;
        this.productName = productDetails.productname;
        console.log('UIN:', this.uinno);
        console.log('Product Name:', this.productName);
      }
    }
  }
  // get policies for Fund Redirection
  getPoliciesForFundRedirection() {

    this.fundRedirectionPostService
      .getPoliciesForFR(this.loginType)
      .then((response: any) => {
        console.log("response", response)

        try {
          var valError = response?.NewDataSet?.ScreenData;
          if (valError != undefined) {
          } else {
            this.policyList = response?.NewDataSet?.Table;

            if (this.policyList == undefined) {
              this.displayPopUpComponent.showPopUp(
                "No Policy is eligible for Fund Redirection.",
              );
              this.displayPopUpComponent.nextActions = () => {
                this.Router.navigate(["/post/home"]);
              };
            }
            if (!Array.isArray(this.policyList))
              this.policyList = [this.policyList];
            console.log("this.policyList", this.policyList)
            this.Data.policyNumber = this.policyNumber
            this.onPolicySelect(this.Data);
          }
        } catch (error) { }
      });
  }

  // Shows Fund Details
  onFundRedirect() {
    this.policyData = {
      isPolicyObjAvailable: true,
      polObject: this.policyDetails,
      loginType: this.loginType,
    };
    console.log("policyData", this.policyData)
  }

  redirectToFalse(event: any) {
     this.policynum = this.policyNumber;
    this.policyData = { isPolicyObjAvailable: false, polObject: {} };
  }
  calculateDaysFromFUP(fupDate: string) {
    if (!fupDate) {
      this.daysRemaining = null;
      return;
    }
    const today = moment().startOf('day');
    const fup = moment(fupDate).startOf('day');

    this.daysRemaining = fup.diff(today, 'days');
    console.log("daysRemaining", this.daysRemaining)

  }
  getFormattedValue(value: number): string {
    return (value || 0).toFixed(2).replace(/,/g, '');
  }
  onnofundRedirection() {
    this.router.navigate(['/post/home']);
  }
}
