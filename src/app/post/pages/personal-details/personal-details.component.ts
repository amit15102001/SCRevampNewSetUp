import { Component, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { BasePostComponent } from '../base-post/base-post.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { LocalStorageService } from '../../../shared/services/web-storage/local-storage.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PersonalDetailsService } from './personal-details.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { AddressListService } from '../address-list/address-list.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { FamilyDetails } from './family-details/family-details';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../../shared/common-component/double-action-popup/double-action-popup.component';
import moment from 'moment';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-personal-details',
  standalone: false,
  templateUrl: './personal-details.component.html',
  styleUrl: './personal-details.component.scss',
})
export class PersonalDetailsComponent extends BasePostComponent
implements OnInit  {
  holderDetail: any;
  isPersonalDetailShow = true;
  isCorrespondingAddShow = false;
  isPermanentAddShow = false;
  isFamilyHistoryShow = false;
  lastLoginTimeDiv = false;
  time: any;
  relnWithProposerOptions = [
    "Husband",
    "Wife",
    "Son",
    "Daughter",
    "Father",
    "Mother",
    "Other",
  ];
  customerId: string;
  pancard:any;
  maxFamilyMemberCount: number = 3;
  familyMembers: FamilyDetails[] = new Array();
  today = new Date().toISOString().split("T")[0];
  nriFlag: any;
  moment = moment;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;

  @ViewChildren("relnDropDown") relnDropDown: any;
  minDob = new Date(1930, 0, 1); // 01 Jan 1930
  maxDob = new Date();
  constructor(
    private apiService: ApiServiceService,
    private route: Router,
    private sessionStorageService: SessionStorageService,
    private localStorageService: LocalStorageService,
    private userDetailsService: UserDetailsService,
    private personalDetailsService: PersonalDetailsService,
    public validationService: ValidationService,
    public addressListService: AddressListService,
    public stringConstantService: StringConstantService
  ) {
    super();
    this.pancard =this.sessionStorageService.getCustomerPANStatus();

    this.customerId = this.sessionStorageService.getCustomerId();
    // Get empty models for family member
    for (let index = 0; index < this.maxFamilyMemberCount; index++) {
      this.familyMembers.push(new FamilyDetails());
    }
  }
  override ngOnInit(): void {
    this.addressListService.getNRIUser("", this.loginType).then((response) => {
      this.nriFlag = response;
    });
    this.getCustomerDetails(); // get policy holder details
    this.displayLastLoginTime(); // display last login time of the policy holder
    // this.getFamilyHistory(); // Get Family History
  }

  // get policy holder details
  getCustomerDetails() {
    this.holderDetail = this.userDetailsService.getPersonalDetailsData(
      this.loginType
    );
  }

  // display last login time of the policy holder
  displayLastLoginTime() {
    var lastLoginTimes: any = this.localStorageService.getLastLoginTimes();
    var lastTime =
      lastLoginTimes[this.sessionStorageService.getCustomerMobile()];
    if (
      lastTime !== undefined &&
      lastTime !== null &&
      lastTime !== "null" &&
      lastTime?.trim() !== ""
    ) {
      this.time = new Date(lastTime);
      this.lastLoginTimeDiv = true;
    }
  }

  // cache address to display on address update page
  onEditAddress(addressType: any) {
    const type =
      addressType == "permanentAddress" ? "PERMANENT" : "COMMUNICATION";
    const addressToUpdate: any = {};
    (addressToUpdate.type = addressType),
      (addressToUpdate.nriFlag = this.nriFlag);
    addressToUpdate[`HOLDER_${type}_ADDRESS1`] =
      this.holderDetail[`HOLDER_${type}_ADDRESS1`];
    addressToUpdate[`HOLDER_${type}_ADDRESS2`] =
      this.holderDetail[`HOLDER_${type}_ADDRESS2`];
    addressToUpdate[`HOLDER_${type}_ADDRESS3`] =
      this.holderDetail[`HOLDER_${type}_ADDRESS3`];
    addressToUpdate[`HOLDER_${type}_CITY`] =
      this.holderDetail[`HOLDER_${type}_CITY`];
    addressToUpdate[`HOLDER_${type}_STATE`] =
      this.holderDetail[`HOLDER_${type}_STATE`];
    addressToUpdate[`HOLDER_${type}_PINCODE`] =
      this.holderDetail[`HOLDER_${type}_PINCODE`];

    if (
      addressToUpdate.type != "permanentAddress" &&
      addressToUpdate.nriFlag == 1
    ) {
      this.doubleActionPopupComponent.show = true;
      this.doubleActionPopupComponent.popUpMsgg =
        this.stringConstantService.nriCorrespondenceAddress;
      this.doubleActionPopupComponent.action1 = "Yes";
      this.doubleActionPopupComponent.action2 = "No";
    } else if (
      addressToUpdate.type == "permanentAddress" &&
      addressToUpdate.nriFlag == 1
    ) {
      this.doubleActionPopupComponent.show = true;
      this.doubleActionPopupComponent.popUpMsgg =
        this.doubleActionPopupComponent.popUpMsgg =
        this.stringConstantService.nriPermanentAddress;
      this.doubleActionPopupComponent.action1 = "Yes";
      this.doubleActionPopupComponent.action2 = "No";
    } else if (addressToUpdate.nriFlag == 0) {
      // this.route.navigate(["/post/update-address"]);
      this.route.navigate(["/post/update-address"]);
    }

    this.sessionStorageService.setAddressToUpdate(addressToUpdate);
  }

  firstAction() {
    // this.route.navigate(["/post/update-address"]);
    this.route.navigate(["/post/update-address"]);
  }

  // Get Family History
  getFamilyHistory() {
    this.personalDetailsService
      .getFamilyHistory(this.customerId, this.loginType)
      .then((data: any) => {
        if (data !== 0) {
          // success
          data = data?.NewDataSet?.Table;
          console.log(data,'familyData')
          if (data !== undefined && data !== null && data !== "") {
            // always take 0th index(It contains latest nominne)
            if (Array.isArray(data)) data = data[0];

            for (let index = 1; index <= this.maxFamilyMemberCount; index++) {
              var memberRelation = data[`REL_WITH_PROPOSER_${index + 1}`];
              if (memberRelation == undefined && memberRelation == null) {
                memberRelation = "";
              }
              this.familyMembers[index - 1] = new FamilyDetails(
                data[`REL_WITH_PROPOSER_${index}`],
                data[`NAME_${index}`],
                data[`DOB_${index}`]
              );
            }
          }
        }
      });
  }

  // Save Family History
  saveFamilyHistory() {
    if (!this.validateFamilyMembers()) {
      return;
    }
    this.personalDetailsService
      .saveFamilyHistory(this.generateFamilyHistoryXML())
      .then((response: any) => {
        if (response == 1) {
          // Success
          this.displayPopUpComponent.showPopUp(
            "Family history saved successfully"
          );
        } else {
          // Failure
          this.displayPopUpComponent.showPopUp("Failed to save family history");
        }
      });
  }

  // generate XML of Family Members
  generateFamilyHistoryXML() {
    var familyHistoryXML = `<?xml version='1.0' encoding='utf-8' ?>
                                <FamilyHistory>
                                    <Rel_with_Proposer_1>${this.familyMembers[0].relation}</Rel_with_Proposer_1>
                                    <Name_1>${this.familyMembers[0].name}</Name_1>
                                    <DOB_1>${this.familyMembers[0].dob}</DOB_1>
                                    <Rel_with_Proposer_2>${this.familyMembers[1].relation}</Rel_with_Proposer_2>
                                    <Name_2>${this.familyMembers[1].name}</Name_2>
                                    <DOB_2>${this.familyMembers[1].dob}</DOB_2>
                                    <Rel_with_Proposer_3>${this.familyMembers[2].relation}</Rel_with_Proposer_3>
                                    <Name_3>${this.familyMembers[2].name}</Name_3>
                                    <DOB_3>${this.familyMembers[2].dob}</DOB_3>
                                    <cust_id>${this.customerId}</cust_id>
                                    <Policy_No></Policy_No>
                                </FamilyHistory>`;
    familyHistoryXML = this.apiService.escapeInputHTML(familyHistoryXML);
    return familyHistoryXML;
  }

  validateFamilyMembers(): boolean {
    let hasAtLeastOneCompleteMember = false;
  
    for (let i = 0; i < this.familyMembers.length; i++) {
      const member = this.familyMembers[i];
  
      const nameFilled = !!member.name?.trim();
      const relationFilled = !!member.relation?.trim();
      const dobFilled = !!member.dob?.trim();
  
      const filledCount = [nameFilled, relationFilled, dobFilled].filter(v => v).length;
  
      // ❌ Partial entry not allowed
      if (filledCount > 0 && filledCount < 3) {
        this.displayPopUpComponent.showPopUp(
          `Please complete Name, Relation and Date of Birth for Family Details ${i + 1}`
        );
        return false;
      }
  
      // ✔ Fully filled member
      if (filledCount === 3) {
        hasAtLeastOneCompleteMember = true;
  
        // DOB range validation
        const dob = new Date(member.dob);
  
        if (dob < this.minDob || dob > this.maxDob) {
          this.displayPopUpComponent.showPopUp(
            `Date of Birth for Family Details ${i + 1} must be between 01-01-1930 and today`
          );
          return false;
        }
      }
    }
  
    // ❌ No family member entered at all
    if (!hasAtLeastOneCompleteMember) {
      this.displayPopUpComponent.showPopUp(
        'Please enter at least one Family Member'
      );
      return false;
    }
  
    return true;
  }
  
  resetFamilyMembers() {
    // Reset each family member to empty values
    this.familyMembers.forEach((member, index) => {
      this.familyMembers[index] = new FamilyDetails(); // creates a fresh empty member
    });
  } 
}
