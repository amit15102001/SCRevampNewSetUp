import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'post-app-premium-certificate',
  standalone: false,
  templateUrl: './premium-certificate.component.html',
  styleUrl: './premium-certificate.component.scss',
})
export class PremiumCertificateComponent {

  inputData: any;
  policyNumber: any;
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  loginType = "post";
  policynum: any = '';

  constructor(
    private userDetailsService: UserDetailsService,
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(this.loginType);
    this.dob = data.HOLDERPERSONDOB;
     console.log(history.state.policyData)

  const policyNumberhistory = history.state.policyData;
  if(policyNumberhistory){
   console.log('ssssssetautodebitpolicyNumber', policyNumberhistory);
  this.policynum = policyNumberhistory.policy;
}
  }

  onClick() {
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.inputData = {
      policyNumber: this.policyNumber,
      dob: this.dob,
      loginType: this.loginType,
    }
  }

}
