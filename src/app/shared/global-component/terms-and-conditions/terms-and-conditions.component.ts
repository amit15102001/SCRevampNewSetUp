import { Component, Input, OnInit, ViewEncapsulation } from "@angular/core";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { Router } from "@angular/router";


@Component({
  selector: 'app-terms-and-conditions',
  standalone: false,
  templateUrl: './terms-and-conditions.component.html',
  styleUrl: './terms-and-conditions.component.scss',
})
export class TermsAndConditionsComponent { 

    @Input() loginType: any;
  isModalVisible: boolean = false;
  modalHeader: string = "";
  modalContent: string = "";
  privacyPolicyContent: string = "";
  disclaimerContent: string = "";
  submitBtnName: any = "OK";

  constructor(private apiService: ApiServiceService,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.getDisclaimerAndPrivacyPolicyContent();
  }

  getDisclaimerAndPrivacyPolicyContent() {
    // get content of privacy policy
    this.apiService
      .makeGetRequest("assets/html/privacy-policy-content.html")
      .then((privacyPolicyData: any) => {
        this.privacyPolicyContent = privacyPolicyData;
      });

    // get content of disclaimer
    this.apiService
      .makeGetRequest("assets/html/disclaimer-content.html")
      .then((disclaimerData: any) => {
        this.disclaimerContent = disclaimerData;
      });
  }

  openModal(content: string, title: string) {
    this.isModalVisible = true;
    this.modalHeader = title;
    this.modalContent = content;
    document.body.classList.add('modal-open');
  }

  closeModal() {
    this.isModalVisible = false;
    document.body.classList.remove('modal-open');
  }

 redirectContactus(){
    if(this.loginType == "pre"){

      this.router.navigate(['/contact-us'])
    }else{
      this.router.navigate(['/post/connect-with-advisor'])

    }
  }

  // openModal(content: string, header: string) {
  //   this.isModalVisible = true;
  //   this.modalHeader = header;
  //   this.modalContent = content;
  // }

  // closeModal() {
  //   this.isModalVisible = false;
  // }
}
