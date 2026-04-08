import { Component, Input, OnInit, ViewChild } from "@angular/core";
import { FeedbackService } from "../../../shared/services/feedback/feedback.service";
import { DeviceVerificationService } from "../../../shared/services/device-verification/device-verification.service";
import { DisplayPopUpComponent } from "../../../shared/global-component/display-pop-up/display-pop-up.component";

@Component({
  selector: "app-feedback-form",
  templateUrl: "./feedback-form.component.html",
  styleUrls: ["./feedback-form.component.css"],
  standalone: false
})
export class FeedbackFormComponent implements OnInit {
  @Input() customerMobile: any;

  constructor(
    private feedbackService: FeedbackService,
    private deviceVerificationService: DeviceVerificationService,
  ) { }

  showStorePopUp = false;
  storeName = "Play Store";
  storeLink = "";
  feedbackDivId = true;
  appRatingErrId = false;
  serviceRatingErrId = false;
  appRatingErrMsg: any;
  serviceRatingErrMsg: any;
  rate: any;
  serviceRate: any;
  appRating: any = [5, 4, 3, 2, 1];
  serviceRating: any = [5, 4, 3, 2, 1];
  commentsId: string = "";
  appRate: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  ngOnInit(): void { }

  notNowClick() {
    this.feedbackDivId = false;
  }

  hitrating() {
    this.appRatingErrId = false;
    this.serviceRatingErrId = false;
  }

  onChangeRate(rate: any) {
    this.appRate = rate;
  }

  submitAppRating() {
    if (
      this.appRate == "" ||
      this.appRate == undefined ||
      this.appRate == null
    ) {
      this.appRatingErrId = true;
      this.appRatingErrMsg = "Kindly provide rating for the application.";
    } else if (
      this.serviceRate == "" ||
      this.serviceRate == undefined ||
      this.serviceRate == null
    ) {
      this.serviceRatingErrId = true;
      this.serviceRatingErrMsg = "Kindly provide rating for the service experience.";
    } else {
      var feedbackData = this.feedbackService.getFeedbackData(
        this.customerMobile,
        this.appRate,
        this.serviceRate,
        this.commentsId,
        "",
      );

      this.feedbackService
        .saveAppRatingDetails(feedbackData)
        .then((response: any) => {
          if (response == 1) {
            this.notNowClick();
            if (
              (parseInt(this.appRate) >= 4 ||
                parseInt(this.serviceRate) >= 4) &&
              this.deviceVerificationService.getDeviceType() !=
              "laptop or desktop"
            ) {
              if (this.deviceVerificationService.isIOS()) {
                this.storeName = "App Store";
                this.storeLink =
                  "https://apps.apple.com/app/sbi-life-smart-care/id1627221447";
              } else {
                this.storeName = "Play Store";
                this.storeLink =
                  "https://play.google.com/store/apps/details?id=com.sbilife.smartcare";
              }

              this.showStorePopUp = true;
            } else
              this.displayPopUpComponent.showPopUp(
                "Thank you for your valuable feedback.",
              );
          } else {
            this.displayPopUpComponent.showPopUp("Something went wrong");
          }
        });
    }
  }
  openStore() {
    this.showStorePopUp = false;
    window.open(this.storeLink);
  }
}