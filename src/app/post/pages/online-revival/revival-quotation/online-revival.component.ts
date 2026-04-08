import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-online-revival',
  standalone: false,
  templateUrl: './online-revival.component.html',
  styleUrl: './online-revival.component.scss',
})
export class OnlineRevivalComponent {
  selectedPolicy: any;
  policyNumber: any;
  openLoginType='post'
  sessionpolicy: any;
  noPolicyFounddata: boolean=true;
    policynum: any = '';

   constructor(private route: ActivatedRoute,   
  private sessionStorageService: SessionStorageService,
   ){}

   ngOnInit(): void {
    console.log("getDataFromRoute");
    
    this.getDataFromRoute();

     console.log(history.state.policyData)

  const policyNumberhistory = history.state.policyData;
  if(policyNumberhistory){
   console.log('sssssonlinerevievalpolicyNumber', policyNumberhistory);
  this.policynum = policyNumberhistory.policy;
}

   }

   getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policyNumber != undefined && params.policyNumber != null) {
        let policyNumber = params.policyNumber;
        if (
          policyNumber != '' &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          console.log("policyNumber",policyNumber);

                    this.sessionpolicy =  this.sessionStorageService.getUserPolicies(),
                console.log("sessionpolicy",this.sessionpolicy);
        let data =  this.sessionpolicy.filter((val:any) => val.policyNumber == policyNumber)
          
          this.onPolicySelect(data[0]);
        }
    }
    })
  }


      onPolicySelect(policy: any) {
    this.selectedPolicy = policy;
    this.policyNumber = policy.policyNumber;
    console.log('the policy data is',this.selectedPolicy)
    // this.getData()
  }

  noPolicyFound(data:any){
    console.log("dataaa",data);
    this.noPolicyFounddata = data;
  }
}
