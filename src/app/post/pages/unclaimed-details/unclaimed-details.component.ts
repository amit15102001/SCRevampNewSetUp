import {
  AfterViewChecked,
  AfterViewInit,
  Component,
  Input,
  OnInit,
  SimpleChanges,
  ViewChild,
} from "@angular/core";
import { BasePostComponent } from '../base-post/base-post.component';
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
import { DateMethodsService } from "../../../shared/services/date-methods/date-methods.service";



@Component({
  selector: 'app-unclaimed-details',
  standalone: false,
  templateUrl: './unclaimed-details.component.html',
  styleUrl: './unclaimed-details.component.scss',
})
export class UnclaimedDetailsComponent   extends BasePostComponent
 {

  constructor(
    private sessionStorageService: SessionStorageService,
    private dateService: DateMethodsService,
   
  ) {
    super()
  }
  selectedPolicy: any;
  policyNumber: any;


  inputData: any;

  onPolicySelect(policy: any) {
    console.log(policy);
  this.selectedPolicy = policy.policyNumber;
  this.policyNumber = policy.policyNumber;
 
  this.inputData = {
    policyNumber:this.policyNumber,
    dob: this.dateService.convertDate(
      this.sessionStorageService.getCustomerDOB(),
    ),
    loginType: this.loginType,
  };
}



}
