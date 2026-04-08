import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { ReferAFriendService } from './refer-a-friend.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { BasePostComponent } from '../base-post/base-post.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-refer-a-friend',
  standalone: false,
  templateUrl: './refer-a-friend.component.html',
  styleUrl: './refer-a-friend.component.scss',
})
export class ReferAFriendComponent extends BasePostComponent implements OnInit {
  constructor(
    private referAFriendService: ReferAFriendService,
    private stringsService: StringConstantService,
    public validationService: ValidationService
  ) {
    super();
  }
  isEmailValidationRequired: boolean = false;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  override ngOnInit(): void { }

  public ReferForm = new FormGroup({
    name: new FormControl("", Validators.required),
    // validate email only if entered by user
    email: new FormControl(
      "",
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
    ),
    phone: new FormControl("", [
      Validators.required,
      Validators.pattern(/^[6-9][0-9]{9}$/)
    ]),
    city: new FormControl(""),
  });

  get name() {
    return this.ReferForm.get("name");
  }

  get f() {
    return this.ReferForm.controls;
  }

  onSubmitClick() {
    if (this.ReferForm.valid) {
      //valid form then proceed to refer
      const inputData = {
        name: this.f.name.value,
        mobile: this.f.phone.value,
      };
      this.referAFriendService
        .referToFriend(inputData)
        .then((referResponse: any) => {
          if (referResponse == 1) {
            // success
            // this.displayPopUpComponent.showPopUp(
            //   `Thanks for referring ${this.f.name.value} to us. Our Advisor will reach shortly to assist.`
            // );
            // this.ReferForm.reset(); // clear form values
            this.displayPopUpComponent.showPopUp(
              `Thanks for referring ${this.f.name.value} to us. Our Advisor will reach shortly to assist.`,
              () => {
                this.ReferForm.reset();
              }
            );
          } else {
            // failure
            this.displayPopUpComponent.showPopUp(
              this.stringsService.serviceFailureMsg
            );
          }
        });
    } else {
      this.ReferForm.markAllAsTouched();
    }
  }

  sanitizeName(event: any) {
    let value = event.target.value;

    value = value.replace(/[^a-zA-Z ]/g, '');
    value = value.replace(/  +/g, ' ');
    value = value.trimStart();

    this.ReferForm.get('name')?.setValue(value, { emitEvent: false });
  }

  sanitizeMobile(event: any) {
    let value = event.target.value;

    value = value.replace(/[^0-9]/g, '');
    value = value.slice(0, 10); // limit to 10 digits

    this.ReferForm.get('phone')?.setValue(value, { emitEvent: false });
  }

  // sanitizeEmail(event: any) {
  //   let value = event.target.value;

  //   // Allow letters, numbers, @ . _ -
  //   value = value.replace(/[^a-zA-Z0-9@._-]/g, '');

  //   // Allow only one @
  //   const atCount = (value.match(/@/g) || []).length;
  //   if (atCount > 1) {
  //     value = value.substring(0, value.lastIndexOf('@'));
  //   }

  //   this.ReferForm.get('email')?.setValue(value, { emitEvent: false });
  // }
  sanitizeEmail(event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // STRICT: remove spaces & invalid chars
    const sanitized = value.replace(/[^a-zA-Z0-9@._-]/g, '');

    if (sanitized !== value) {
      const cursorPos = input.selectionStart || 0;

      this.ReferForm.controls.email.setValue(sanitized, { emitEvent: false });

      // restore cursor
      setTimeout(() => {
        input.setSelectionRange(cursorPos - 1, cursorPos - 1);
      });
    }
  }



  sanitizeCity(event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Allow ONLY letters and space
    value = value.replace(/[^a-zA-Z ]/g, '');

    // Replace multiple spaces with single space
    value = value.replace(/\s+/g, ' ');

    // Prevent leading space
    value = value.replace(/^ /, '');

    this.ReferForm.get('city')?.setValue(value, { emitEvent: false });
  }

}
