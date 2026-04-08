import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-bonus-details',
  standalone: false,
  templateUrl: './bonus-details.component.html',
  styleUrl: './bonus-details.component.scss',
})
export class BonusDetailsComponent {

  inputData: any;
  policyNumber: any;
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  loginType = "post";

  constructor(
    private userDetailsService: UserDetailsService,
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(this.loginType);
    this.dob = data.HOLDERPERSONDOB;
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
