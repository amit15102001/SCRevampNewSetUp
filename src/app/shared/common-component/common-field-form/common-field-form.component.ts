import { AfterViewInit, Component, EventEmitter, Input, NgZone, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CaptchaComponent } from '../captcha/captcha.component';
declare var $: any;

@Component({
  selector: 'sc-common-field-form',
  standalone: false,
  templateUrl: './common-field-form.component.html',
  styleUrl: './common-field-form.component.scss'
})
export class CommonFieldFormComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild(CaptchaComponent)
  captchaComponent!: CaptchaComponent;
  @Input() showmpin: any;
  @Input()
  parentForm!: FormGroup;
  @Output() captchaAnswerEvent = new EventEmitter<number>();

  private datePicker: any;
  today = new Date();
  startDate = new Date(1980, 0, 1);

  constructor(private zone: NgZone) { }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.datePicker = $('#dob').datepicker({
      format: 'dd/mm/yyyy',
      startDate: '01/01/1994',
      endDate: new Date(),
      autoclose: true,
      todayHighlight: true
    }).on('changeDate', (e: any) => {
      let value = e.format('dd/mm/yyyy');
      this.zone.run(() => {
        this.parentForm.get('dob')?.setValue(value);
        this.parentForm.get('dob')?.markAsTouched();
        this.parentForm.get('dob')?.updateValueAndValidity();
      });
    });
  }

  ngOnDestroy(): void {
    if (this.datePicker) {
      this.datePicker.datepicker('destroy');
    }
  }

  get control() {
    return this.parentForm.get('dob');
  }

  get captcha() {
    return this.parentForm.get('captcha');
  }

  onCaptchaGenerated(ans: any) {
    this.captchaAnswerEvent.emit(ans);
  }

  refreshCaptcha() {
    this.captchaComponent.generateCaptcha();
  }

  onCaptchaInput(event: any) {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
  }
}
