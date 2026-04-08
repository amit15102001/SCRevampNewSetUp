import { Component, OnInit, ViewChild } from '@angular/core';
import { BasePostComponent } from '../base-post/base-post.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { AddressUpdateComponent } from '../../../shared/common-component/address-update/address-update.component';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';
import { UpdateMarqueeService } from '../../../shared/services/update-marquee/update-marquee.service';
// import { Router } from '@angular/router';
// import { BasePostComponent } from '../base-post/base-post.component';
// import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
// import { AddressUpdateComponent } from '../../../shared/common-component/address-update/address-update.component';
// import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
// import { UpdateMarqueeService } from '../../../shared/services/update-marquee.service';
// import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';

@Component({
  selector: 'app-update-address',
  standalone: false,
  templateUrl: './update-address.component.html',
  styleUrl: './update-address.component.scss'
})
export class UpdateAddressComponent extends BasePostComponent
implements OnInit{
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  @ViewChild(AddressUpdateComponent)
  addressUpdate: AddressUpdateComponent;

  addressObj: any;
 constructor( private router:Router,
  private sessionStorageService: SessionStorageService,
    private updateMarqueesevice: UpdateMarqueeService,
    private routerParams: RouteParamsService){
  super();
 }

 override ngOnInit(): void {
  this.updateMarqueesevice
    .getMsgString("Address_Update")
    .then((response: any) => {
      if (response != "" && response != null && response != undefined) {
        this.displayPopUp.showPopUp(
          response?.APP_MSG,
          this.routerParams.redirectToPostLoginHome
        );
      }
    });
  this.setAddressToEdit();
}

ngOnDestroy() {
  this.sessionStorageService.removeItemInSessionStorage("addressToUpdate");
}

setAddressToEdit() {
  try {
    const add =
      this.sessionStorageService.getItemFromSessionStorage("addressToUpdate");
    var addressToUpdate = JSON.parse(add ? add : "");
    if (addressToUpdate.type == "permanentAddress") {
      this.addressObj = {
        mobile: this.sessionStorageService.getCustomerMobile(),
        email: this.sessionStorageService.getCustomerEmail(),
        addr1: addressToUpdate.addr1,
        addr2: addressToUpdate.addr2,
        addr3: addressToUpdate.addr3,
        pinCode: addressToUpdate.pinCode,
        addrType: (addressToUpdate.type = "PR"),
        nriFlag: addressToUpdate.nriFlag,
      };
    } else {
      this.addressObj = {
        mobile: this.sessionStorageService.getCustomerMobile(),
        email: this.sessionStorageService.getCustomerEmail(),
        addr1: addressToUpdate.addr1,
        addr2: addressToUpdate.addr2,
        addr3: addressToUpdate.addr3,
        pinCode: addressToUpdate.pinCode,
        addrType: (addressToUpdate.type = "02"),
        nriFlag: addressToUpdate.nriFlag,
      };
    }
  } catch (error) {}
}




  onClickcr(){
  

        
this.router.navigate(['/post/ekyc-address']);

  }
    onClickpr(){
  

        
this.router.navigate(['/post/ekyc-address']);

  }
}
