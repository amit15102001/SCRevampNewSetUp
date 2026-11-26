import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Component({
  selector: 'app-display-pop-up',
  standalone: false,
  templateUrl: './display-pop-up.component.html',
  // styleUrl: './display-pop-up.component.scss',
    styleUrls: ['./display-pop-up.component.scss'],
})
export class DisplayPopUpComponent {
  @Input() buttonName: any = 'OK';
  @Input() closebutton: any = false;
  popUpMsg: any;
  show = false;
  nextActions: any;
  isBirthdayPopUp: boolean = false;
  errorCode: any;
  buttonDisable: boolean = true;
  showCloseIcon: boolean = true;
  constructor(
    private apiService: ApiServiceService, 
    private sanitizer: DomSanitizer,
    public router: Router,
  ) {}

  ngOnInit(): void {
    // this.apiService.openPopupObservable.subscribe((isActive) => {
    //   if (!isActive) {
    //     this.showPopUp("No Internet Connection.");
    //     return false;
    //   }
    // });
  }

  showPopUp = (popmsg: any, nextAction?: any, showCloseIcon: boolean = true) => {
    console.log('in');
    this.popUpMsg = this.sanitizer.bypassSecurityTrustHtml(popmsg);
    this.errorCode = '';
    this.show = true;
    this.showCloseIcon = showCloseIcon;
    if (nextAction) {
      this.nextActions = nextAction;
    }
  };

  showMultiplePopUp = (popmsg: any, nextAction?: any): Promise<void> => {
    return new Promise((resolve) => {
      this.popUpMsg = this.sanitizer.bypassSecurityTrustHtml(popmsg);
      this.errorCode = '';
      this.show = true;

      this.nextActions = () => {
        if (nextAction) {
          nextAction(); // Execute the provided callback if available
        }
        resolve(); // Resolve the promise to continue the flow
      };
    });
  };

  closePopup() {
    this.show = false;
    if(this.closebutton) this.redirectToHome()
    if (this.nextActions) this.nextActions();
    this.nextActions = undefined;
  }

  redirectToHome(){
    if(this.apiService.getIsLogin()) {
      this.router.navigate(['/post/home']);
    }
    else {
      this.router.navigate(['/']);
    }
  }

  closeModal() {
    this.show = false;
    // if (this.nextActions) this.nextActions();
    // this.nextActions = undefined;
  }
}
