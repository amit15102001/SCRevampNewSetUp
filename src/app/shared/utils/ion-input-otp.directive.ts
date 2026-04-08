import {
    Directive,
    ElementRef,
    HostListener,
    Renderer2,
    forwardRef
  } from '@angular/core';
  import {
    ControlValueAccessor,
    NG_VALUE_ACCESSOR
  } from '@angular/forms';
  
  @Directive({
    selector: 'ion-input-otp[formControlName], ion-input-otp[formControl], ion-input-otp[ngModel]',
    providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => IonInputOtpValueAccessorDirective),
        multi: true
      }
    ]
  })
  export class IonInputOtpValueAccessorDirective implements ControlValueAccessor {
    private _onChange = (_: any) => {};
    private _onTouched = () => {};
  
    constructor(private el: ElementRef, private rdr: Renderer2) {}
  
    /** Instead of reading from event, get value directly from native element */
    @HostListener('ionInput')
    onInput() {
      const nativeEl = this.el.nativeElement;
      const value = nativeEl.value || ''; // gets the full OTP input
      this._onChange(value);
    }
  
    @HostListener('ionBlur')
    onBlur() {
      this._onTouched();
    }
  
    writeValue(value: any): void {
      this.rdr.setProperty(this.el.nativeElement, 'value', value ?? '');
    }
  
    registerOnChange(fn: any): void {
      this._onChange = fn;
    }
  
    registerOnTouched(fn: any): void {
      this._onTouched = fn;
    }
  
    setDisabledState(isDisabled: boolean): void {
      this.rdr.setProperty(this.el.nativeElement, 'disabled', isDisabled);
    }
  }
  