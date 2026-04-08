import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-fund-switch',
  standalone: false,
  templateUrl: './fund-switch.component.html',
  styleUrl: './fund-switch.component.scss',
})
export class FundSwitchComponent {


  @Input() policyData: any;
  @Input() personalData: any;
  @Input() loginType: any;

  callnextcomp: boolean = false;

  ngOnInit(): void {
    console.log("policyData", this.policyData);


  }
  callnext() {
    
    this.callnextcomp = true
  }
}
