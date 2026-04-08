import { ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { BasePostComponent } from '../base-post/base-post.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { AddressListService } from './address-list.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { Location } from '@angular/common';
import { DoubleActionPopupComponent } from '../../../shared/global-component/double-action-popup/double-action-popup.component';

@Component({
  selector: 'app-address-list',
  standalone: false,
  templateUrl: './address-list.component.html',
  styleUrl: './address-list.component.scss',
})
export class AddressListComponent extends BasePostComponent implements OnInit {
  IserrorPopup = false;
  inputHOLDER_COMMUNICATION_ADDRESS1: any;
  inputHOLDER_COMMUNICATION_ADDRESS2: any;
  inputHOLDER_COMMUNICATION_ADDRESS3: any;
  inputHOLDER_COMMUNICATION_STATE: any;
  inputHOLDER_COMMUNICATION_PINCODE: any;
  inputCityId: any;
  inputHOLDER_PERMANENT_ADDRESS1: any;
  inputHOLDER_PERMANENT_ADDRESS2: any;
  inputHOLDER_PERMANENT_ADDRESS3: any;
  inputHOLDER_PERMANENT_CITY: any;
  inputHOLDER_PERMANENT_STATE: any;
  inputHOLDER_PERMANENT_PINCODE: any;
  alerttextParaId = "";
  IsCorrespondingAdd = false;
  IsPermanentAdd = true;
  correspondenceAdd: any;
  permanentAdd: any;
  addressToUpdate: any;
  isShowAddressUpdate = false;
  constructor(
    private location: Location,
    private apiService: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private route: Router,
    private sessionStorageService: SessionStorageService,
    public stringConstantService: StringConstantService,
    private addressListService: AddressListService,
    private cd: ChangeDetectorRef
  ) {
    super();
  }

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent | undefined;



  @ViewChild(DoubleActionPopupComponent)
  DoubleActionPopupComponent!: DoubleActionPopupComponent;
  // @Input()   override loginType: any;
  @Input() personalData: any;
  @Input() holderPersonalDetails: any;
  @Input() custId?: any = ''
  @Input() inputData: any;   // 👈 required for [inputData]
  @Input() policyData: any;
 
  addressObj: any;
  nriFlag: any;
  onClickcr() {



    // this.router.navigate(['/postLogin/ekyc-address']);

  }
  onClickpr() {



    // this.router.navigate(['/postLogin/ekyc-address']);

  }
  override ngOnInit(): void {
    console.log("this.personalData",this.personalData)
    if(this.personalData?.flagCheck == 'open'){
      this.loginType = "open"

      // add session code
    }
    this.policyData
    // console.log(this.policyData,'address');
    console.log(this.inputData,'inputData');
    this.addressListService.getNRIUser("", this.loginType, this.custId).then((response) => {
      this.nriFlag = response;
    });
    if (this.loginType !== "post") {
      this.getHolderDetails();
    } else {
      this.apiService
        .getCaptcha(this.sessionStorageService.getCustomerId())
        .then((capcha) => {
          this.getCustomerDetails();
        });
    }
  }

  goBack() {
    this.location.back();
  }
  getHolderDetails() {
    console.log(this.holderPersonalDetails);
    
    let correspondenceAddress = "",
      permanentAddress = "";
    correspondenceAddress =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS1;
    correspondenceAddress =
      correspondenceAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS2;
    correspondenceAddress =
      correspondenceAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS3;
    correspondenceAddress =
      correspondenceAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_COMMUNICATION_CITY;
    correspondenceAddress =
      correspondenceAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_COMMUNICATION_STATE;
    correspondenceAddress =
      correspondenceAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_COMMUNICATION_PINCODE;
    permanentAddress = this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS1;
    permanentAddress =
      permanentAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS2;
    permanentAddress =
      permanentAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS3;
    permanentAddress =
      permanentAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_PERMANENT_CITY;
    permanentAddress =
      permanentAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_PERMANENT_STATE;
    permanentAddress =
      permanentAddress +
      ", " +
      this.holderPersonalDetails.HOLDER_PERMANENT_PINCODE;

    this.setAddressList(correspondenceAddress, permanentAddress);
    this.inputHOLDER_COMMUNICATION_ADDRESS1 =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS1;
    this.inputHOLDER_COMMUNICATION_ADDRESS2 =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS2;
    this.inputHOLDER_COMMUNICATION_ADDRESS3 =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_ADDRESS3;
    this.inputHOLDER_COMMUNICATION_STATE =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_STATE;
    this.inputHOLDER_COMMUNICATION_PINCODE =
      this.holderPersonalDetails.HOLDER_COMMUNICATION_PINCODE;
    this.inputCityId = this.holderPersonalDetails.HOLDER_COMMUNICATION_CITY;

    this.inputHOLDER_PERMANENT_ADDRESS1 =
      this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS1;
    this.inputHOLDER_PERMANENT_ADDRESS2 =
      this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS2;
    this.inputHOLDER_PERMANENT_ADDRESS3 =
      this.holderPersonalDetails.HOLDER_PERMANENT_ADDRESS3;
    this.inputHOLDER_PERMANENT_CITY =
      this.holderPersonalDetails.HOLDER_PERMANENT_CITY;
    this.inputHOLDER_PERMANENT_STATE =
      this.holderPersonalDetails.HOLDER_PERMANENT_STATE;
    this.inputHOLDER_PERMANENT_PINCODE =
      this.holderPersonalDetails.HOLDER_PERMANENT_PINCODE;
    this.cd.detectChanges();
  }

  getCustomerDetails() {
    try {
      var jsonArrHolder: any = this.userDetailsService.getPersonalDetailsData(
        this.loginType
      );

      if (!Array.isArray(jsonArrHolder)) {
        var temp = jsonArrHolder;
        jsonArrHolder = new Array();
        jsonArrHolder.push(temp);
      }

      for (var i = 0; i < jsonArrHolder.length; i++) {
        var HOLDER_COMMUNICATION_ADDRESS1,
          HOLDER_COMMUNICATION_ADDRESS2,
          HOLDER_COMMUNICATION_ADDRESS3,
          HOLDER_COMMUNICATION_CITY,
          HOLDER_COMMUNICATION_STATE,
          HOLDER_COMMUNICATION_PINCODE,
          HOLDER_PERMANENT_ADDRESS1,
          HOLDER_PERMANENT_ADDRESS2,
          HOLDER_PERMANENT_ADDRESS3,
          HOLDER_PERMANENT_CITY,
          HOLDER_PERMANENT_STATE,
          HOLDER_PERMANENT_PINCODE;

        let correspondenceAddress = "",
          permanentAddress = "";
        HOLDER_COMMUNICATION_ADDRESS1 =
          jsonArrHolder[i].HOLDER_COMMUNICATION_ADDRESS1;
        if (HOLDER_COMMUNICATION_ADDRESS1 == undefined) {
          HOLDER_COMMUNICATION_ADDRESS1 = "";
        } else {
          correspondenceAddress = HOLDER_COMMUNICATION_ADDRESS1;
        }

        HOLDER_COMMUNICATION_ADDRESS2 =
          jsonArrHolder[i].HOLDER_COMMUNICATION_ADDRESS2;
        if (HOLDER_COMMUNICATION_ADDRESS2 == undefined) {
          HOLDER_COMMUNICATION_ADDRESS2 = "";
        } else {
          correspondenceAddress =
            correspondenceAddress + ", " + HOLDER_COMMUNICATION_ADDRESS2;
        }

        HOLDER_COMMUNICATION_ADDRESS3 =
          jsonArrHolder[i].HOLDER_COMMUNICATION_ADDRESS3;
        if (HOLDER_COMMUNICATION_ADDRESS3 == undefined) {
          HOLDER_COMMUNICATION_ADDRESS3 = "";
        } else {
          correspondenceAddress =
            correspondenceAddress + ", " + HOLDER_COMMUNICATION_ADDRESS3;
        }

        HOLDER_COMMUNICATION_CITY = jsonArrHolder[i].HOLDER_COMMUNICATION_CITY;
        if (HOLDER_COMMUNICATION_CITY == undefined) {
          HOLDER_COMMUNICATION_CITY = "";
        } else {
          correspondenceAddress =
            correspondenceAddress + ", " + HOLDER_COMMUNICATION_CITY;
        }

        HOLDER_COMMUNICATION_STATE =
          jsonArrHolder[i].HOLDER_COMMUNICATION_STATE;
        if (HOLDER_COMMUNICATION_STATE == undefined) {
          HOLDER_COMMUNICATION_STATE = "";
        } else {
          correspondenceAddress =
            correspondenceAddress + ", " + HOLDER_COMMUNICATION_STATE;
        }

        HOLDER_COMMUNICATION_PINCODE =
          jsonArrHolder[i].HOLDER_COMMUNICATION_PINCODE;
        if (HOLDER_COMMUNICATION_PINCODE == undefined) {
          HOLDER_COMMUNICATION_PINCODE = "";
        } else {
          correspondenceAddress =
            correspondenceAddress + ", " + HOLDER_COMMUNICATION_PINCODE;
        }

        HOLDER_PERMANENT_ADDRESS1 = jsonArrHolder[i].HOLDER_PERMANENT_ADDRESS1;
        if (HOLDER_PERMANENT_ADDRESS1 == undefined) {
          HOLDER_PERMANENT_ADDRESS1 = "";
        } else {
          permanentAddress = HOLDER_PERMANENT_ADDRESS1;
        }

        HOLDER_PERMANENT_ADDRESS2 = jsonArrHolder[i].HOLDER_PERMANENT_ADDRESS2;
        if (HOLDER_PERMANENT_ADDRESS2 == undefined) {
          HOLDER_PERMANENT_ADDRESS2 = "";
        } else {
          permanentAddress =
            permanentAddress + ", " + HOLDER_PERMANENT_ADDRESS2;
        }

        HOLDER_PERMANENT_ADDRESS3 = jsonArrHolder[i].HOLDER_PERMANENT_ADDRESS3;
        if (HOLDER_PERMANENT_ADDRESS3 == undefined) {
          HOLDER_PERMANENT_ADDRESS3 = "";
        } else {
          permanentAddress =
            permanentAddress + ", " + HOLDER_PERMANENT_ADDRESS3;
        }

        HOLDER_PERMANENT_CITY = jsonArrHolder[i].HOLDER_PERMANENT_CITY;
        if (HOLDER_PERMANENT_CITY == undefined) {
          HOLDER_PERMANENT_CITY = "";
        } else {
          permanentAddress = permanentAddress + ", " + HOLDER_PERMANENT_CITY;
        }

        HOLDER_PERMANENT_STATE = jsonArrHolder[i].HOLDER_PERMANENT_STATE;
        if (HOLDER_PERMANENT_STATE == undefined) {
          HOLDER_PERMANENT_STATE = "";
        } else {
          permanentAddress = permanentAddress + ", " + HOLDER_PERMANENT_STATE;
        }

        HOLDER_PERMANENT_PINCODE = jsonArrHolder[i].HOLDER_PERMANENT_PINCODE;
        if (HOLDER_PERMANENT_PINCODE == undefined) {
          HOLDER_PERMANENT_PINCODE = "";
        } else {
          permanentAddress = permanentAddress + ", " + HOLDER_PERMANENT_PINCODE;
        }

        this.setAddressList(correspondenceAddress, permanentAddress);
        this.inputHOLDER_COMMUNICATION_ADDRESS1 = HOLDER_COMMUNICATION_ADDRESS1;
        this.inputHOLDER_COMMUNICATION_ADDRESS2 = HOLDER_COMMUNICATION_ADDRESS2;
        this.inputHOLDER_COMMUNICATION_ADDRESS3 = HOLDER_COMMUNICATION_ADDRESS3;
        this.inputHOLDER_COMMUNICATION_STATE = HOLDER_COMMUNICATION_STATE;
        this.inputHOLDER_COMMUNICATION_PINCODE = HOLDER_COMMUNICATION_PINCODE;
        this.inputCityId = HOLDER_COMMUNICATION_CITY;

        this.inputHOLDER_PERMANENT_ADDRESS1 = HOLDER_PERMANENT_ADDRESS1;
        this.inputHOLDER_PERMANENT_ADDRESS2 = HOLDER_PERMANENT_ADDRESS2;
        this.inputHOLDER_PERMANENT_ADDRESS3 = HOLDER_PERMANENT_ADDRESS3;
        this.inputHOLDER_PERMANENT_CITY = HOLDER_PERMANENT_CITY;
        this.inputHOLDER_PERMANENT_STATE = HOLDER_PERMANENT_STATE;
        this.inputHOLDER_PERMANENT_PINCODE = HOLDER_PERMANENT_PINCODE;
      }
      // self.hideLoader();
    } catch (error: any) {
      console.log(error);
      // self.hideLoader();
      this.IserrorPopup = true;
      this.alerttextParaId = "No record found.";
    }
  }

  setAddressList(correspondenceAddress: any, permanentAddress: any) {
    this.correspondenceAdd = correspondenceAddress;
    this.permanentAdd = permanentAddress;
    for (let index = 0; index < 2; index++) {
      if (index == 0) {
        this.IsCorrespondingAdd = true;
      } else {
        this.IsPermanentAdd = true;
      }
    }
  }

  onEditAddress(addressType: any) {
    if (addressType == "permanentAddress") {
      if (this.nriFlag == 1) {
        //hardcode double display
        this.DoubleActionPopupComponent.show = true;
        this.DoubleActionPopupComponent.popUpMsgg =
          this.stringConstantService.nriPermanentAddress;
        this.DoubleActionPopupComponent.action1 = "Yes";
        this.DoubleActionPopupComponent.action2 = "No";
      }
      this.addressObj = {
        //   type : "permanentAddress",
        //   HOLDER_PERMANENT_ADDRESS1 : this.inputHOLDER_PERMANENT_ADDRESS1,
        //   HOLDER_PERMANENT_ADDRESS2 :  this.inputHOLDER_PERMANENT_ADDRESS2,
        //   HOLDER_PERMANENT_ADDRESS3 : this.inputHOLDER_PERMANENT_ADDRESS3,
        //   HOLDER_PERMANENT_CITY : this.inputHOLDER_PERMANENT_CITY,
        //   HOLDER_PERMANENT_STATE : this.inputHOLDER_PERMANENT_STATE,
        //   HOLDER_PERMANENT_PINCODE : this.inputHOLDER_PERMANENT_PINCODE,
        mobile: this.holderPersonalDetails?.HOLDER_MOBILE,
        email: this.holderPersonalDetails?.HOLDER_EMAILID,
        addr1: this.inputHOLDER_PERMANENT_ADDRESS1,
        addr2: this.inputHOLDER_PERMANENT_ADDRESS2,
        addr3: this.inputHOLDER_PERMANENT_ADDRESS3,
        pinCode: this.inputHOLDER_PERMANENT_PINCODE,
        addrType: "PR",
        type: addressType,
        nriFlag: this.nriFlag,
      };
      sessionStorage.setItem(
        "addressToUpdate",
        JSON.stringify(this.addressObj)
      );
    } else {
      if (this.nriFlag == 1) {
        this.DoubleActionPopupComponent.show = true;
        this.DoubleActionPopupComponent.popUpMsgg =
          this.stringConstantService.nriCorrespondenceAddress;
        this.DoubleActionPopupComponent.action1 = "Yes";
        this.DoubleActionPopupComponent.action2 = "No";
      }
      this.addressObj = {
        //   type : "correspondenceAddress",
        //   HOLDER_COMMUNICATION_ADDRESS1 : this.inputHOLDER_COMMUNICATION_ADDRESS1,
        //   HOLDER_COMMUNICATION_ADDRESS2 :  this.inputHOLDER_COMMUNICATION_ADDRESS2,
        //   HOLDER_COMMUNICATION_ADDRESS3 : this.inputHOLDER_COMMUNICATION_ADDRESS3,
        //   HOLDER_COMMUNICATION_CITY : this.inputCityId,
        //   HOLDER_COMMUNICATION_STATE : this.inputHOLDER_COMMUNICATION_STATE,
        //   HOLDER_COMMUNICATION_PINCODE : this.inputHOLDER_COMMUNICATION_PINCODE,
        mobile: this.holderPersonalDetails?.HOLDER_MOBILE,
        email: this.holderPersonalDetails?.HOLDER_EMAILID,
        addr1: this.inputHOLDER_COMMUNICATION_ADDRESS1,
        addr2: this.inputHOLDER_COMMUNICATION_ADDRESS2,
        addr3: this.inputHOLDER_COMMUNICATION_ADDRESS3,
        pinCode: this.inputHOLDER_COMMUNICATION_PINCODE,
        addrType: "02",
        type: addressType,
        nriFlag: this.nriFlag,
      };
      sessionStorage.setItem(
        "addressToUpdate",
        JSON.stringify(this.addressObj)
      );
    }
    if (this.loginType == "open") {
      this.isShowAddressUpdate = true;
      } else if (this.loginType == "post" && this.addressObj.nriFlag == 0) {
        this.route.navigate(["/post/update-address"]);
      }
    // } else if (this.loginType == "post") {
    //   this.route.navigate(["/post/update-address"]);
    // }
  }

  firstAction() {
    this.route.navigate(["/post/update-address"]);
  }

  closePopup() {
    this.IserrorPopup = false;
  }
}
