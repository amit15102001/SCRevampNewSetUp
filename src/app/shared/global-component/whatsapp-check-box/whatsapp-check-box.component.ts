import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { Router } from '@angular/router';
import { ServiceListService } from '../../app-string/service-list.service';
import { WhatsuppServiceService } from '../../services/whatsuppService/whatsupp-service.service';

@Component({
  selector: 'app-whatsapp-check-box',
  standalone: false,
  templateUrl: './whatsapp-check-box.component.html',
  styleUrl: './whatsapp-check-box.component.scss'
})
export class WhatsappCheckBoxComponent {
  @Input() mobileNumber: any;
  @Input() loginType: any;
  @Input() loginvalue:any;
  @Output() whatsappData = new EventEmitter();
      @Input() pageName: any;

  showWhatsup: any = true;
  flag = false; // for checking status of registerfor whatsup
  isOptIn!: boolean;
  whatsappStrSource = "OPTIN";
  whatsappSource = "LITMUS";
  loginDatavalue: any;

  constructor(
    private session: SessionStorageService,
    private api: ApiServiceService,
    private serviceListService: ServiceListService,
    private router: Router,
    private whatsupApiService:WhatsuppServiceService,
  ) { }

  ngOnInit(): void {
    console.log("aaaaaaaaa",this.mobileNumber,this.loginType,this.loginvalue);
    

     if (this.pageName == "updatecontact") {
    } else {
      this.getwhatsuppStatusCheck();
    }

    if (this.loginType == "post" && this.session.isAlreadyOptInForWhatsapp()) {
      console.log("postandwhtsup1");

      this.showWhatsup = true;
    }
    const loginurl = this.router.url.includes("login");
        const loginsessionid = sessionStorage.getItem("sessionID")
            // console.log("whatsuppcompo", this.loginType, this.session?.isAlreadyOptInForWhatsapp(),url,sessionid);

            
    if(loginurl && !loginsessionid){      
      this.isOptIn = true;
    }
    console.log("this.isOptIn",this.isOptIn,this.loginDatavalue);
    



    
  }

  onChangeWhatsappOpt() {
    return new Promise((resolve, reject) => {
      console.log("isOptIn",this.isOptIn);
      if (this.isOptIn) {
        if (this.session.isAlreadyOptInForWhatsapp()) {
          this.loginDatavalue = sessionStorage.getItem("ServiceHitWhatsup");
          console.log("onChangeWhatsappOptpre",this.loginDatavalue);
              this.api.callServiceHits("WhatsUpHit", this.loginDatavalue, "");      

          resolve(true);
        } else {
          resolve(this.registerForWhatsapp());
          // showDualActionPopup(whatsapp_optIn_confirMsg, whatsappAction1, whatsappAction2, doNotOptForWhatsapp, registerForWhatsapp)
        }
      } else {
        resolve(false);
      }
    });
  }

  registerForWhatsapp() {
    // console.log("mmm", this.mobileNumber);

    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.whatsupoptin as any
      )?.[this.loginType];
      var resultTag = serviceName + "Result";
      let custId = this.session.getCustomerId();
      var csrfTokenValue = this.api.get104AuthKey();
      var sr = `<${serviceName} xmlns="http://tempuri.org/">
                        <strMobile>${this.mobileNumber}</strMobile>
                        <strMsg></strMsg>
                        <strSource>${this.whatsappStrSource}</strSource>
                        <Source>${this.whatsappSource}</Source>
                        <strAuthKey>${csrfTokenValue}</strAuthKey>
                        ${this.api.getSecurityParameters("", this.loginType)}
                    </${serviceName}>`;
      this.api.makePostRequestproductionforwhatsupp(serviceName, sr).subscribe((response: any) => {

      // this.api.makePostRequestPOS(serviceName, sr).subscribe((response: any) => {
        var result = response?.[resultTag];
        try {
          console.log("if 1", result, this.loginType);

          if (result == "1") {
            if (this.loginType == "post" || this.loginType == "pre")
              this.loginDatavalue = sessionStorage.getItem("ServiceHitWhatsup");
              this.api.callServiceHits("WhatsUpHit", this.loginDatavalue, "");
            console.log("if 1");

            sessionStorage.setItem("isOptInForWhatsapp", "1");
            this.flag = true;
            resolve(true);
          } else {
            console.log("else", result, this.loginType);

            if (result?.trim() == "FAILUARE |  You are already opted In.") {
              if (this.loginType == "post" || this.loginType == "pre")
                console.log("else");

              sessionStorage.setItem("isOptInForWhatsapp", "1");
              this.loginDatavalue = sessionStorage.getItem("ServiceHitWhatsup");
              this.api.callServiceHits("WhatsUpHit", this.loginDatavalue, "");      

              this.flag = true;
              resolve(true);
            }
            this.flag = false;
            resolve(false);
          }
        } catch (error) {
          this.flag = false;
          resolve(false);
        }
      });
    });
  }

    onChangeWhatsappOptUpdateMobile() {
    return new Promise((resolve, reject) => {
      console.log("isOptInonChangeWhatsappOptUpdateMobile", this.isOptIn);
      if (this.isOptIn) {
        console.log("this.isOptIntrue", this.isOptIn, this.mobileNumber);
        // resolve(this.registerForWhatsapp());
        resolve(true);
      } else {
        console.log("this.isOptInfalse", this.isOptIn);
        resolve(false);
      }
    });
  }
  getwhatsuppStatusCheck() {
  this.loginDatavalue = sessionStorage.getItem("ServiceHitWhatsup");

  if (this.loginDatavalue) {
    this.whatsupApiService.getUserwhatsuppCheckStatus(this.loginDatavalue)
      .then((res: any) => {
        console.log("res", typeof res, res, this.loginDatavalue);

        if (res === "1") {
          this.showWhatsup = false;
        } else {
          this.showWhatsup = true;
        }
      })
      .catch((error) => {
        console.log("API call failed:", error);
        this.showWhatsup = true;
      });
  } else {
    console.warn("loginDatavalue is not found in sessionStorage.");
  }
}
}
