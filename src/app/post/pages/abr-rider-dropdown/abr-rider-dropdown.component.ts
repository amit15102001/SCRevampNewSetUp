import { HttpClient } from '@angular/common/http';
import { Component, Input, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-abr-rider-dropdown',
  standalone: false,
  templateUrl: './abr-rider-dropdown.component.html',
  styleUrl: './abr-rider-dropdown.component.scss',
})
export class AbrRiderDropdownComponent {
  @Input() policyList: any;
  sessionID: any = '';
  productList: any;
  showList = false;
  eligiblePolicies: IeligiblePolicy[] = [];
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}
  ngOnInit(): void {
    // Wait a tick to allow @Input() binding to complete
    setTimeout(() => {
      if (this.policyList?.length) {
        this.checkEligiblePolicies();
      }
    }, 0);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['policyList'] && this.policyList?.length) {
      console.log(this.policyList);
      this.checkEligiblePolicies();
    }
  }

  toggleList() {
    this.showList = !this.showList;
  }
  payRenewalNavExtras:any

  optForABR(policy: any) {
    console.log('Opting ABR for', policy.policyNo);
    // this.router.navigate(["/post/abr-rider"], {
    //   queryParams: {
    //     policy: policy.policyNumber,
    //   },
    // });
    this.payRenewalNavExtras = {
      state: { policyData: policy },
    };
    this.router.navigate(['/post/abr-rider'], this.payRenewalNavExtras);
    //  Here you can call your ABR rider API / navigate to ABR page
  }

  async checkEligiblePolicies(): Promise<void> {
    try {
      const res: any = await firstValueFrom(
        this.http.get('assets/Json/abr-products.json'),
      );
      console.log(res);
      const minDate = res.Date_Diff.minDate;
      console.log(minDate);
      this.productList = res?.Product_Code || [];
      const validProductCodes = this.productList.map((res: any) =>
        res.slice(0, 2),
      );
      const validUINVersions = this.productList.map((res: any) =>
        parseInt(res.slice(3, 5)),
      );

      console.log('Loaded productList:', this.productList);
      this.eligiblePolicies = [];

      console.log(this.policyList);

      for (const policy of this.policyList) {
        console.log(policy);
        console.log(res);
        console.log(policy.STATUS);
        if (policy.STATUS?.toLowerCase() !== 'inforce') {
          console.log(policy.STATUS);
          console.warn(
            ` ${policy.POLICYNO} failed: Status is '${policy.STATUS}', must be 'Inforce'`,
          );
          continue;
        }

        const { UIN, policycategory, DATEOFCOMMENCEMENT, UNPAIDPREMIUM } =
          policy;

        // if (policycategory?.toLowerCase() !== "individual") {
        //   continue;
        // }
        const productIndex = validProductCodes.indexOf(
          policy.POLICYNO.substring(0, 2).toUpperCase(),
        );
        const isValidProduct =
          productIndex !== -1 &&
          UIN.split('V')[1] >= validUINVersions[productIndex];

        if (!isValidProduct) {
          continue;
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let docDateDiff = this.calculateDateDiff(
          this.updateYearSameAsToday(DATEOFCOMMENCEMENT, today),
          today,
        );
        if (
          docDateDiff > res.Date_Diff?.maxDate ||
          docDateDiff < res.Date_Diff?.minDate
        ) {
          continue;
        }
        const diffDays = moment(
          this.updateYearSameAsToday(DATEOFCOMMENCEMENT, today),
        ).diff(today, 'days');

        console.log(
          res.Date_Diff?.minDate > diffDays,
          res.Date_Diff?.minDate,
          diffDays,
        );
        if (res.Date_Diff?.minDate > diffDays) {
          continue;
        }
        const dueDateDiff = this.calculateDateDiff(UNPAIDPREMIUM, today);
        console.log('duedate', dueDateDiff, res?.Date_Diff?.DueDate);

        console.log(UNPAIDPREMIUM);
        console.log(
          UNPAIDPREMIUM.toUpperCase(),
          moment(this.updateYearSameAsToday(DATEOFCOMMENCEMENT, today))
            .format('DD-MMM-YYYY')
            .toUpperCase(),
        );
        if (
          UNPAIDPREMIUM.toUpperCase() !=
          moment(this.updateYearSameAsToday(DATEOFCOMMENCEMENT, today))
            .format('DD-MMM-YYYY')
            .toUpperCase()
        ) {
          continue;
        }
        if (dueDateDiff < 0) {
          continue;
        }

        //  If all checks pass
        console.log(`${policy.POLICYNO} is ABR Eligible`);

        this.eligiblePolicies.push({
          policyNumber: policy.POLICYNO,
          productName: policy.PRODUCTNAME,
          dueDate: policy.UNPAIDPREMIUM,
          UIN: policy.UIN,
        });
      }

      console.log('\n Final Eligible Policies:', this.eligiblePolicies);
    } catch (error) {
      console.error(' Error loading ABR eligibility:', error);
    }
  }
  private calculateDateDiff(dateInput: string | Date, today: Date): number {
    const date = new Date(dateInput);
    return Math.round(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
  }
  // private updateYearSameAsToday(docDateStr: string, today: Date): Date {
  //   const docDate = new Date(docDateStr);
  //   docDate.setFullYear(today.getFullYear());
  //   return docDate;
  // }

  private updateYearSameAsToday(docDateStr: string, today: Date): Date {
    const docDate = new Date(docDateStr);
    // Set year to current year first
    docDate.setFullYear(today.getFullYear());
    // If the date has already passed this year, move to next year
    if (docDate < today) {
      docDate.setFullYear(today.getFullYear() + 1);
    }
    return docDate;
  }
}
export interface IeligiblePolicy {
  policyNumber: string;
  productName: string;
  dueDate: string;
  UIN: string;
}
