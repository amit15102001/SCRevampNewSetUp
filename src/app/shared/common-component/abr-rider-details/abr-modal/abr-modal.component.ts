import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-abr-modal',
  standalone: false,
  templateUrl: './abr-modal.component.html',
  styleUrl: './abr-modal.component.scss',
})
export class AbrModalComponent {
 @Input() calciPremData: any = "";
  @Input() policyFormData: any = "";
@Output() onCloseModal = new EventEmitter<'confirm' | 'close'>(); // Emit type

  submitBtnName: any = "I Confirm";

  constructor() {}

  ngOnInit(): void {
    console.log("calciPremData",this.calciPremData);
    console.log("policyFormData",this.policyFormData);
  }

  isExpanded = false;

toggleText() {
  this.isExpanded = !this.isExpanded;
}
closeModal() {
  // Emit 'close' when modal is closed without confirmation
  this.onCloseModal.emit('close');
}

confirmbtn() {
  // Emit 'confirm' when "I Confirm" button is clicked
  this.onCloseModal.emit('confirm');
}

formatIndianNumber(value: any): string {
    if (value === null || value === undefined || value === "") return "0";
    const num = Number(value);
    if (isNaN(num)) return "0";

    // check if decimal part exists
    if (num % 1 === 0) {
      // integer → no decimals
      return num.toLocaleString("en-IN");
    } else {
      // has decimals → keep them
      return num.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }
  }


  formatIndianNumberWithZero(value: any){
  // Handle null, undefined, or empty string
  if (value === null || value === undefined || value === "") return "0.00";

  // Convert to string and remove commas & trim spaces
  const cleanedValue = String(value).replace(/,/g, "").trim();

  // Convert to number
  const num = Number(cleanedValue);

  // If not a valid number, return "0.00"
  if (isNaN(num)) return "0.00";

  // Format number in Indian style with exactly 2 decimal places
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

}
