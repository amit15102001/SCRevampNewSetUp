import { AbstractControl, ValidationErrors } from '@angular/forms';

export function policyValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  const regex = /^[A-Za-z0-9]{11}$/;

  if (!regex.test(value)) {
    return { invalidPolicy: true };
  }
  return null;
}
