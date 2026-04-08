import { Component, Input, ViewChild, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import moment from "moment";

@Component({
  selector: 'app-date-input',
  standalone: false,
  templateUrl: './date-input.component.html',
  styleUrl: './date-input.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class DateInputComponent {
  @Input() label: string = '';
  @Input() name: string = '';
  @Input() control: any;
  @Input() noBorder: boolean = false;

  @Input() isFormControl: any;
  @Input() formGroup: any;
  @Input() type: any;
  @Input() datePlaceHolder: string = '';
  @Input() maxDate: any;
  // New input field added as the user may need a custom placeholder on the blur event.
  @Input() blurdatePlaceHolder: string = "";
  @Input() startDate: any;
  @Input() isDisabled: boolean = false;

  showDob: boolean = false;
  dobErrMsg: any;
  dob: any;
  // startDate: any;
  dobcalender: any;
  moment = moment;

  @ViewChild("picker") picker: any;

  constructor(private route:ActivatedRoute) { }

 ngOnInit(): void {

    this.route.queryParams.subscribe((params: any) => {

      console.log(this.formGroup.dob,"dddd",this.dob,"fgh",this.control);
      
      if (params.dob && params.dob != undefined &&
        params.dob != null && params.dob !== "") {
        this.isDisabled = true;
    
        this.formGroup.controls.dob.setValue(params.dob)
      }
      
    
    });
    

   }

  onBlurPlaceHolderData() {
    this.datePlaceHolder = this.blurdatePlaceHolder;
  }

  showDatePicker() {
    let self = this;
    setTimeout(() => {
      self.picker.open();
    }, 50);
  }
  formatDates(input: any) {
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
        if (!(year[1] <= 12)) dob = year[0] + "/";
        else if (
          !(
            year[2] >= 1900 &&
            year[2] <=
            (this.name === "annuityPayoutDate"
              ? moment().year() + 1
              : moment().year())
          ) &&
          dob.length == 10
        ) {
          dob = year[0] + "/" + year[1] + "/";
        } else if (/[a-zA-Z]/g.test(year[2])) {
          dob = year[0] + "/" + year[1] + "/";
        }

        let date = moment(dob, "DD/MM/YYYY");
        if (date == moment()) {
          dob = "";
        }
      } else if (/[a-zA-Z]/g.test(dob)) dob = "";
      {
        let date = moment(dob, "DD/MM/YYYY");
        if (date == moment()) {
          dob = "";
        } else if (/[a-zA-Z]/g.test(dob)) dob = "";
      }
    }

    this.control.setValue(dob);
  }

  //   formatDates(input:any){
  //     var dob = input?.target?.value
  //     if (input.key == "Backspace" ) {
  //         dob = dob
  //         this.control.setValue(dob);
  //     }
  //     else if(dob.length == 10) {
  //         dob = dob.replaceAll(/[a-zA-Z]/g, "")
  //         if (dob?.length >= 2 && dob?.length < 5) {
  //             dob = dob.replaceAll("/", "")
  //             var date = dob.slice(0, 2)
  //             var month = dob.length > 2 ? dob.slice(2) : ""
  //             if (Number(date) <= 31 && Number(date) >= 1) dob = date + "/" + month
  //             else dob = ""
  //         }
  //         else if (dob?.length >= 5 && dob?.length < 7) {
  //             var month = dob.split("/")
  //             // var year = ""
  //             if (month.length == 3) year = month[2]
  //             else year = dob.length > 5 ? month[1].slice(2) : ""
  //             month[1] = month[1].slice(0, 2)
  //             if (!(month[0] <= 31)) dob = ""
  //             else if (Number(month[1]) >= 1 && Number(month[1]) <= 12) dob = month[0] + "/" + month[1] + "/" + year
  //             else dob = month[0] + "/"
  //         }
  //         else if (dob?.length <= 10 && dob?.length >= 7) {

  //             var year = dob.split("/")
  //             if (!(year[1] <= 12)) dob = year[0] + "/";
  //             else if (!(year[2] >= 1900 && year[2] <= moment().year()) && dob.length == 10) {
  //                 dob = year[0] + "/" + year[1] + "/";
  //             }
  //             else if (/[a-zA-Z]/g.test(year[2])) {
  //                 dob = year[0] + "/" + year[1] + "/";
  //             }
  //         }
  //         else if (/[a-zA-Z]/g.test(dob)) dob = ""
  //         console.log(dob)
  //         this.control.setValue(dob);
  //     }

  //   }

  onDateKeyPress(event: KeyboardEvent) {
    const allowed = /^[0-9/]$/; // allow only digits and separators

    if (!allowed.test(event.key)) {
      event.preventDefault();  // block letters, special chars, spaces
    }
  }

  onDatePaste(event: ClipboardEvent) {
    const pasteData = event.clipboardData?.getData('text') ?? '';

    if (!/^[0-9/-]+$/.test(pasteData)) {
      event.preventDefault(); // block invalid paste
    }
  }

  assignDate() {
    var dob = this.dobcalender;
    dob = moment(dob).format("DD/MM/YYYY");
    this.control.setValue(dob);
    this.control.markAsTouched();
  }
}