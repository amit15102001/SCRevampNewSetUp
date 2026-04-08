import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function validDateRangeValidator(): ValidatorFn {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;

    return (control: AbstractControl): ValidationErrors | null => {
        const value = control.value;

        if (!value) {
            return null; // allow empty, required is separate
        }

        let day: number, month: number, year: number;

        if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
          [year, month, day] = value.split('-').map(Number);
        } else {
          // Handle dd/mm/yyyy (Bootstrap datepicker)
          const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
          if (!match) return { invalidFormat: true };
          day = Number(match[1]);
          month = Number(match[2]);
          year = Number(match[3]);
        }

        const inputDate = new Date(year, month - 1, day);
        const minDate = new Date(1940, 0, 1);
        const maxDate = new Date();

        // Invalid date (like 32/01/2020) or out of range
        if (
            isNaN(inputDate.getTime()) ||
            year < 1940 ||
            year > maxDate.getFullYear() ||
            inputDate < minDate ||
            inputDate > maxDate
        ) {
            return { invalidRange: true };
        }

        return null; // valid
    };
}


