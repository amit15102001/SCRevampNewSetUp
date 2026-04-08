import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-verify-mpin',
  standalone: false,
  templateUrl: './verify-mpin.component.html',
  styleUrls: ['./verify-mpin.component.scss']
})
export class VerifyMpinComponent implements AfterViewInit {

  activeTab: 'mobile' | 'email' | 'policy' = 'mobile';

  @ViewChild('mobileTabBtn') mobileTabBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('emailTabBtn') emailTabBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('policyTabBtn') policyTabBtn!: ElementRef<HTMLButtonElement>;

  constructor(private router: Router) { }

  ngAfterViewInit() {
    this.activateMobileTab();
  }

  activateMobileTab() {
    const tab = new bootstrap.Tab(this.mobileTabBtn.nativeElement);
    tab.show();
  }

  activateEmailTab() {
    const tab = new bootstrap.Tab(this.emailTabBtn.nativeElement);
    tab.show();
  }

  activatePolicyTab() {
    const tab = new bootstrap.Tab(this.policyTabBtn.nativeElement);
    tab.show();
  }

  navigateToSetUpMpin() {
    this.router.navigate(['/setup-mpin']);
  }
}
