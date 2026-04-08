import { Component, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { ActivatedRoute } from '@angular/router';
import { StringConstantService } from '../../app-string/string-constant.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { UnclaimedDetailsService } from "./unclaimed-details.service";



@Component({
  selector: 'app-unclaimed-shared-details',
  standalone: false,
  templateUrl: './unclaimed-shared-details.component.html',
  styleUrl: './unclaimed-shared-details.component.scss',
})
export class UnclaimedSharedDetailsComponent implements OnChanges {
  @Input() inputData: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  policyNumber: any;
  loginType: any;
  showdata: boolean=false;
  data: any[];
  dob: any;

  constructor(

    private UnclaimedDetailsService: UnclaimedDetailsService,
    private stringService: StringConstantService,
    private routeparamservice:RouteParamsService
  ) {
  }

 

  ngOnChanges(changes: SimpleChanges): void {

    // Run logic when inputData changes
    if (changes['inputData'] && changes['inputData'].currentValue) {
  
      const newData = changes['inputData'].currentValue;
      console.log("inputData changed:", newData);
  
      // Extract proposalNumber from inputData
      this.policyNumber=newData.policyNumber;
      this.loginType      = newData.loginType;
      this.dob=newData.dob
  
      // Now call same API
      this.onUnclaimedSubmit();
    }
  
  
  }

  onUnclaimedSubmit() {
   
    if (this.policyNumber !== undefined) {
      // this.inputData = {
      //   policyNumber:this.policyNumber,
      //   dob: this.dateService.convertDate(
      //     this.sessionStorageService.getCustomerDOB(),
      //   ),
      //   loginType: this.loginType,
      // };

      this.UnclaimedDetailsService.getUnclaimedDetail(
        this.dob,
        this.policyNumber,
      )
        .then((response: any) => {
          try {
            if (
              !response ||
              response == null ||
              response == undefined ||
              response == 0
            ) {
              this.showdata = false;
              this.displayPopUpComponent.showPopUp(
               "No unclaimed details found"
              );
            } else {
              this.showdata = true;
              this.data = [];
              if (!Array.isArray(response)) this.data.push(response);
              else this.data = response;
              console.log(this.data);
            }
          } catch (error) {
            console.error(error);
            this.displayPopUpComponent.showPopUp(
              this.stringService.technicalFailureMsg,this.routeparamservice.redirectToPostLoginHome
            );
          }
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }

}
