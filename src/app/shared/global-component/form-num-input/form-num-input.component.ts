import {
  Component,
  Input,
  OnInit,
  SimpleChanges,
  ViewChild,
} from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import moment from "moment";
import { StringConstantService } from "../../app-string/string-constant.service";
import { ValidationService } from "../../services/validation-Service/validation.service";
import { DeviceVerificationService } from "../../services/device-verification/device-verification.service";
import { FormControl, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-form-num-input",
  templateUrl: "./form-num-input.component.html",
  styleUrl: "./form-num-input.component.scss",
  standalone: false,
})
export class FormNumInputComponent implements OnInit {

  constructor(
    public stringService: StringConstantService,
    public validationService: ValidationService,
    private route: ActivatedRoute,
    public deviceVerificationService: DeviceVerificationService,
  ) { }

  @Input() formNumber: any;
  @Input() dob: any;
  @Input() isDisabled: boolean = false;
  dobErrMsg: string = "";
  showDob = true;
  moment = moment;
  dobcalender: any;
  isMobile: any;
  inputs: any;
  dateForm: FormGroup;
  today = new Date();
  inputFormNumber: any = "";
  formErrMsg: string = "";
  formNumberLength: number = 10;
  startDate = new Date(1980, 0, 1);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params: any) => {
      if (
        params.policy != undefined &&
        params.policy != null &&
        params.policy != ""
      )
        this.isDisabled = true;
    });
    if (this.formNumber) {
      this.inputFormNumber = this.formNumber?.toUpperCase();
    }
    this.isMobile = this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    if (this.formNumber) {
      this.inputFormNumber = this.formNumber;
    }

    this.dateForm = new FormGroup({
      'dob': new FormControl('', Validators.required),
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dob'] && changes['dob'].currentValue) {

      const dobValue = changes['dob'].currentValue;
      let parsedDob: moment.Moment;

      if (moment.isMoment(dobValue)) {
        parsedDob = dobValue;
      }
      else {
        const rawDob = decodeURIComponent(dobValue);
        parsedDob = moment(rawDob, ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'], true);
      }

      if (parsedDob.isValid()) {
        this.dob = parsedDob.format('DD/MM/YYYY');
        this.dateForm.controls['dob'].setValue(this.dob);
        this.dobErrMsg = '';
      } else {
        this.dob = '';
        this.dobErrMsg = 'Invalid Date Format';
      }
    }
  }

  @ViewChild("picker") picker: any;
  showDatePicker() {
    let self = this;
    setTimeout(() => {
      self.picker.open();
    }, 50);
  }

  onInputFormNumber() {
    if (
      this.inputFormNumber == undefined ||
      this.inputFormNumber == null ||
      this.inputFormNumber?.trim()?.length !== this.formNumberLength
    ) {
      this.formErrMsg = this.stringService.inValidPolicyPreErr;
    } else {
      this.formErrMsg = "";
    }
  }

  validateformNumber() {
    if (
      this.inputFormNumber == undefined ||
      this.inputFormNumber == null ||
      this.inputFormNumber?.trim() == "" ||
      this.inputFormNumber?.trim()?.length !== 10
    ) {
      this.formErrMsg = this.stringService.inValidPolicyPreErr;
      return {
        isValid: false,
      };
    } else {
      this.formErrMsg = "";
      return {
        isValid: true,
        data: this.inputFormNumber?.trim()?.toUpperCase(),
      };
    }
  }

  formatDates(input: any) {
    // Update with your desired date format and validation rules
    this.dobErrMsg = "";
    var dob = input?.target?.value;
    if (input.key == "Backspace") {
      dob = dob;
    } else {
      dob = dob.replaceAll(/[a-zA-Z]/g, "");
      if (dob?.length >= 2 && dob?.length < 5) {
        dob = dob.replaceAll("/", "");
        var date = dob.slice(0, 2);
        var month = dob.length > 2 ? dob.slice(2) : "";
        if (Number(date) <= 31 && Number(date) >= 1) dob = date + "/" + month;
        else dob = "";
      } else if (dob?.length >= 5 && dob?.length < 7) {
        var month = dob.split("/");
        // var year = ""
        if (month.length == 3) year = month[2];
        else year = dob.length > 5 ? month[1].slice(2) : "";
        month[1] = month[1].slice(0, 2);
        if (!(month[0] <= 31)) dob = "";
        else if (Number(month[1]) >= 1 && Number(month[1]) <= 12)
          dob = month[0] + "/" + month[1] + "/" + year;
        else dob = month[0] + "/";
      } else if (dob?.length <= 10 && dob?.length >= 7) {
        var year = dob.split("/");
        if (!(year[0] <= 31)) dob = "";
        else if (!(year[1] <= 12)) dob = year[0] + "/";
        else if (
          !(year[2] >= 1900 && year[2] <= moment().year()) &&
          dob.length == 10
        ) {
          dob = year[0] + "/" + year[1] + "/";
        } else if (/[a-zA-Z]/g.test(year[2])) {
          dob = year[0] + "/" + year[1] + "/";
        }
      } else if (/[a-zA-Z]/g.test(dob)) dob = "";
    }

    this.dob = dob;
  }

  onInputDOB() {
    if (
      this.dob == undefined ||
      this.dob == null ||
      this.dob?.trim() == "" ||
      moment().isSameOrBefore(this.dob)
    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob)
        ? this.stringService.validDate
        : this.stringService.noDOBErr;
    } else {
      this.dobErrMsg = "";
    }
  }

  getData() {
    console.log(this.dateForm.controls['dob'].value, 'this.dateForm.contr')
    this.inputs = {
      formNumber: this.inputFormNumber?.trim(),
      dob: this.dateForm.controls['dob'].value
    };
    return this.inputs;
  }

  validateInputs() {
    const policyValidationData = this.validateformNumber();
    if (!policyValidationData.isValid) {
      return false;
    }
    if (
      this.dateForm.controls['dob'].value == undefined ||
      this.dateForm.controls['dob'].value == null ||
      this.dateForm.controls['dob'].value == '' ||
      !moment(this.dateForm.controls['dob'].value, 'DD/MM/YYYY', true).isValid()

    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob)
        ? this.stringService.validDate
        : this.stringService.noDOBErr;
      return false;
    } else {
      this.dobErrMsg = "";
      return true;
    }
  }

  clearData() {
    this.inputFormNumber = "";
    this.dob = "";
  }

  assignDate() {
    var dob = this.dobcalender;
    dob = moment(dob).format("DD/MM/YYYY");
    this.dob = dob;
    this.validateInputs();
  }

}
