import { Component } from '@angular/core';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';

@Component({
  selector: 'app-policy-holder-guide',
  standalone: false,
  templateUrl: './policy-holder-guide.component.html',
  styleUrl: './policy-holder-guide.component.scss',
})
export class PolicyHolderGuideComponent {
  holderGuidesList: any = [
    {
      title: "Select Language",
      guideLink: "",
      className: "form-control select defult",
    },
    {
      title: "English",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/Life insurance booklet_5x8_Web_Compressed_25102019.pdf",
    },
    {
      title: "Assamese",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Assamese.pdf",
    },
    {
      title: "Bengali",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Bengali.pdf",
    },
    {
      title: "Gujarati",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Gujarati.pdf",
    },
    {
      title: "Hindi",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Hindi.pdf",
    },
    {
      title: "Kannada",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Kannada-Final.pdf",
    },
    {
      title: "Malayalam",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Malayalam.pdf",
    },
    {
      title: "Marathi",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Marathi.pdf",
    },
    {
      title: "Oriya",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Oriya.pdf",
    },
    {
      title: "Punjabi",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Punjabi.pdf",
    },
    {
      title: "Tamil",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Tamil.pdf",
    },
    {
      title: "Telugu",
      guideLink:
        "https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/policy-holder-guides/SBI Life Insurance - Booklet - Telugu_Final.pdf",
    },
  ];
  language: any = this.holderGuidesList[0];

  constructor(private deviceService: DeviceVerificationService) { }

  ngOnInit(): void { }

  downloadGuide() {
    if (this.language.guideLink !== "")
      window.open(
        this.language.guideLink,
        this.deviceService.getAnchorTarget(),
      );
  }
}


