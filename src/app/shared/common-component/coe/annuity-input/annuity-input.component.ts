import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ValidationService } from '../../../services/validation-Service/validation.service';

@Component({
  selector: 'app-annuity-input',
  standalone: false,
  templateUrl: './annuity-input.component.html',
  styleUrl: './annuity-input.component.scss',
})
export class AnnuityInputComponent implements OnInit, OnChanges {

  @Input() isGroupProduct: boolean = false;
  annutiyNumber: string = '';
  annuityNumberErr: string = '';
  mandatoryMark = { 'display': 'none' }

  constructor(
    private validationService: ValidationService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.["isGroupProduct"]?.currentValue !== changes?.["isGroupProduct"]?.previousValue) {
      this.mandatoryMark = { 'display': this.isGroupProduct ? 'contents' : 'none' }
    }
  }

  ngOnInit(): void {
  }

  capitalizeAnnuityNumber(e: any) {
    this.annutiyNumber = this.validationService.alphanumericHypenOnly(e)?.toUpperCase();
  }

}
