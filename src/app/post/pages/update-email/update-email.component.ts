import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-update-email',
  standalone: false,
  templateUrl: './update-email.component.html',
  styleUrl: './update-email.component.scss',
})
export class UpdateEmailComponent {

  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  isShow: boolean = false;
  showSuccess: boolean = false;
  showNewEmailPage: boolean = false;
  mobileNo: any;
  personalDatails: any = {};

  constructor(
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private userDetailsService : UserDetailsService
  ) { }

  ngOnInit(): void {
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    this.dob = data.HOLDERPERSONDOB;
    this.getData()
  }

  onClick() {
    this.router.navigate(['/post/success-email-update']);
  }

  onshowNewEmailPage(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = event;
    this.showSuccess = false;
  }

  onShowSuccess(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = false;
    this.showSuccess = event;
  }

  getData() {
    console.log('this.sessionStorageService.getCustomerPAN()', this.sessionStorageService.getCustomerDOB())
    // pass required data to shared component of Email Update
    this.personalDatails = {
      custMobile: this.sessionStorageService.getCustomerMobile(),
      customerEmail: this.sessionStorageService.getCustomerEmail(),
      customerId: this.sessionStorageService.getCustomerId(),
      customerName: this.sessionStorageService.getHolderName(),
      policyNumber: this.sessionStorageService.getSinglePolicyNo(),
      loginType: 'post',
      dob: this.dob,
    };
    if(!this.personalDatails.customerEmail){
      this.onshowNewEmailPage(true);
    }
    // if (this.policyNumber) {
    //   this.apiservice
    //     .getUserEmail(
    //       this.policyType,
    //       this.policyNumber,
    //       "post",
    //       this.dob,
    //     )
    //     .then((response: any) => {
    //       if (
    //         response?.mobile != undefined &&
    //         response?.mobile != null &&
    //         response?.mobile?.trim() != ""
    //       ) {
    //         this.personalDatails = {
    //           custMobile: response.mobile,
    //           customerEmail: response.data,
    //           customerId: response.otherData.HOLDERID,
    //           customerName: "",
    //           policyNumber: response.otherData.POLICYNUMBER,
    //           dob: response.otherData.HOLDERPERSONDOB,
    //           loginType: this.loginType,
    //         }

    //          if(!this.personalDatails.customerEmail){
    //           this.onshowNewEmailPage(true);
    //         }
    //       }
    //     });
    // }
  }

}