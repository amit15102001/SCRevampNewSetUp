import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { DisplayPopUpComponent } from "../../global-component/display-pop-up/display-pop-up.component";
import { ValidationService } from "../../services/validation-Service/validation.service";


@Component({
  selector: 'app-einsurance-input',
  standalone: false,
  templateUrl: './einsurance-input.component.html',
  styleUrl: './einsurance-input.component.scss',
})
export class EInsuranceInputComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  eInsuranceAcInputId: "";
  errMsg: any;

  constructor(private validationService: ValidationService) {}

  ngOnInit(): void {}

  validateEInsuranceAccNumber(e: any) {
    let accNo = e.target.value;
    if (accNo?.length <= 13) return this.validationService.numberOnly(e);
    else return accNo.slice(0, 13);
  }

  eInsuranceValidation() {
    const accNo = String(this.eInsuranceAcInputId);
    if (
      accNo == "" ||
      accNo.length != 13 ||
      !this.validationService.alphanumericValidation(accNo)
    ) {
      this.errMsg = "Please Enter Valid eInsurance Account Number";

      return false;
    } else if (
      accNo[0] !== "1" &&
      accNo[0] !== "2" &&
      accNo[0] !== "4" &&
      accNo[0] !== "5"
    ) {
      this.errMsg = "Please Enter Valid eInsurance Account Number";

      return false;
    }
    return this.eInsuranceAcInputId;
  }
}
