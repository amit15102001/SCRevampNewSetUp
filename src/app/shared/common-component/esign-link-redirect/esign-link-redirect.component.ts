import { Component, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { AvailLoanService } from '../../services/avail-loan/avail-loan.service';
import { LoanDataModel } from '../../services/loan-data/loan-data-model';
import { LoanDataService } from '../../services/loan-data/loan-data.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { DoubleActionPopupComponent } from '../../global-component/double-action-popup/double-action-popup.component';
import { EsignService } from '../../services/e-sign/esign.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Component({
  selector: 'app-esign-link-redirect',
  standalone: false,
  templateUrl: './esign-link-redirect.component.html',
  styleUrl: './esign-link-redirect.component.scss',
})
export class EsignLinkRedirectComponent implements OnInit, OnDestroy {

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  loanObj: LoanDataModel
  data: any;
  data1: any;
  policyNo: any;
isRider:any=false;
  constructor(private route: ActivatedRoute,
    private esignService: EsignService,
    private sessionStorageService: SessionStorageService,
    private routerParamService: RouteParamsService,
    private availLoanService: AvailLoanService,
    private loanService: LoanDataService,
    public router: Router,
    public apiservice: ApiServiceService
  ) { }

   private routerEventsSubscription: any;

   @HostListener('window:pageshow', ['$event'])
onPageShow(event: PageTransitionEvent) {
  if (event.persisted) {
    console.log('Page restored from back/forward cache');
    location.reload();
  }
}

  ngOnInit() {
     if (this.sessionStorageService.getSessionID() ){
    this.router.navigate(['post/esign-link'])
    } else if(sessionStorage.getItem('isCampaign') === 'true') {
      this.router.navigate(['campaign/esign-link'])
    }
    this.getLoanObj();
    this.handleEsignLogic();

     this.routerEventsSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.handleEsignLogic();
      });
   
  }

   ngOnDestroy() {
    if (this.routerEventsSubscription) {
      this.routerEventsSubscription.unsubscribe();
    }
  }

  firstAction() {
    // this.router.navigate(['/post/update-nominee'], { queryParams: { policyNumber: this.policyNo } })
    if(this.isRider){
      this.router.navigate(['/post/abr-rider'],{ queryParams: { policy: this.policyNo } })
    }else{
    this.router.navigate(['/post/update-nominee'], { queryParams: { policyNumber: this.policyNo } })

    }
  }

 

  secondAction() {
    this.sessionStorageService.removeItemInSessionStorage('EsignUrl');
    this.sessionStorageService.removeItemInSessionStorage("formData");
    this.router.navigate(["/post/home"]);
  }

  async getLoanObj() {
    let loanStatus = await this.availLoanService
      .getSetLoanStatus('', this.loanObj, true)
      .then((response: any) => {
        this.data1 = response
        console.log(response, "loanstatus")
        if (response == 0 || response == '0') return '';
        else return response?.Table;
      });
  }

  removeLoan() {
    this.availLoanService.getSetLoanStatus('7', this.data)

  }

  handleEsignLogic() {
     let URL: any = JSON.parse(this.sessionStorageService.getItemFromSessionStorage('EsignUrl') ?? '')
    this.data = {
      policy: {
        policyNumber: URL.policy,
        custId: URL.custId
      }
    };
    if (URL.isRediredted) {
      URL.isRediredted = false
      this.sessionStorageService.setItemInSessionStorage('EsignUrl', JSON.stringify(URL))
      window.location.href = URL.url
    }
    else {
      this.esignService.getEsignStatus(URL.docId).then((response: any) => {

        ////////////////////////////////////////////
        //rushikesh-Nomineee
        if (URL.isNominee == true) {
          if (response?.status == 'Signed') {
            this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document`,
              this.routerParamService.navigateByState.bind(this, '/post/update-nominee', JSON.stringify({ policyNumber: URL.policyNo }),
              JSON.stringify({ isRedirected: true })))
          } else if (response?.status == 'Customer Rejected') {
            this.sessionStorageService.removeItemInSessionStorage("formData");
            this.displayPopUpComponent.showPopUp(
              "You have rejected the esign. Your Request has been cancelled",
              this.routerParamService.redirectToHome,
            );
          } else if (response?.status == 'Awaiting Signing') {
            this.policyNo = URL.policyNo;
            this.doubleActionPopupComponent.show = true;
            this.doubleActionPopupComponent.popUpMsgg = 'You have not done document esigning. Please proceed again.'
            this.doubleActionPopupComponent.action1 = "Yes";
            this.doubleActionPopupComponent.action2 = "No";
          }
        }
        //suresh-rider
        else if (URL.isRider == true) {
          this.isRider=true;
          if (response?.status == 'Signed') {
            this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document`, this.router.navigate(['/post/abr-rider'], {
              queryParams: {
                policyNumber: URL.policyNo,
              },
              state: {
                isRedirected: true,
              }
            },
            ))
          } else if (response?.status == 'Customer Rejected') {
            this.displayPopUpComponent.showPopUp("Customer has rejected the Esign", this.routerParamService.redirectToHome)
          } else if (response?.status == 'Awaiting Signing') {
            this.policyNo = URL.policyNo;
            this.doubleActionPopupComponent.popUpMsgg='You have not done document esigning. Please proceed again.'
            

             this.doubleActionPopupComponent.show= true;
             this.doubleActionPopupComponent.popUpMsgg = 'You have not done document esigning. Please proceed again.'
             this.doubleActionPopupComponent.action1 = "Yes";
             this.doubleActionPopupComponent.action2 = "No";
          }
        } 
        //sourabh-instaloan
        else {

          if (response?.signerSigningStatus == 'Signed') {
             //sanidhya campaign loan 24/11/25
             if(sessionStorage.getItem('isCampaign') === 'true'){
                 this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you. Once e-signing done by witness, we shall process further. Check updates in <b>TRACK LOAN</b>.
Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`, this.routerParamService.redirectToPreLoginHome)
              }else{
            this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you. Once e-signing done by witness, we shall process further. Check updates in <b>TRACK LOAN</b>.
Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`, this.routerParamService.redirectToPostLoginHome)
          } 
        }
          else if (response?.signerSigningStatus == 'Rejected') {
//sanidhya campaign loan 24/11/25
 if(sessionStorage.getItem('isCampaign') === 'true'){
              //  this.availLoanService.getSetLoanStatus('7', this.data)
            //  .then((res: any) => {
            this.displayPopUpComponent.showPopUp(`You have rejected the esign. Your Request has been cancelled`
              // , this.routerParamService.navigate.bind(this, '/post/policy-loan/track-policy-loan', JSON.stringify({ policy:URL.policy }))
            )
            const interval = setInterval(() => {
              const popupGone = !document.getElementById('alerttextParaId'); // or check visibility
              if (popupGone) {
                clearInterval(interval);
                // this.removeLoan();
                this.router.navigate(["/pre"]);
              }
            }, 300);
            // })
            }else{
            
            //  this.availLoanService.getSetLoanStatus('7', this.data)
            //  .then((res: any) => {
            this.displayPopUpComponent.showPopUp(`You have rejected the esign. Your Request has been cancelled`
              // , this.routerParamService.navigate.bind(this, '/post/policy-loan/track-policy-loan', JSON.stringify({ policy:URL.policy }))
            )
            const interval = setInterval(() => {
              const popupGone = !document.getElementById('alerttextParaId'); // or check visibility
              if (popupGone) {
                clearInterval(interval);
                // this.removeLoan();
                this.router.navigate(["/post"]);
              }
            }, 300);
            // })
          }
          }
             else {
              //sanidhya campaign loan 24/11/25
            if(sessionStorage.getItem('isCampaign') === 'true') {
              this.displayPopUpComponent.showPopUp(
                'You have not done document esigning. Please proceed again through Track Loan.',
                () => {
                  this.router.navigate(
                    ['/pre/track-loan'],
                    { queryParams: { policy: URL.policy } }
                  );
                }
              );
            } else {
              this.displayPopUpComponent.showPopUp('You have not done document esigning. Please proceed again through Track Loan.', this.routerParamService.navigate.bind(this, '/post/policy-loan/track-policy-loan', JSON.stringify({ policy: URL.policy })))
            }

          }

        }

      })
    }

  }

}
