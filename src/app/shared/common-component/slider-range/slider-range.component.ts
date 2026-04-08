import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-slider-range',
  standalone: false,
  templateUrl: './slider-range.component.html',
  styleUrl: './slider-range.component.scss',
})
export class SliderRangeComponent {
  @Input() minSALimit: any;
  @Input() maxSALimit: any;

  premCalc: any;

  emi_numDifferentiation(value: number) {
    var val = Math.abs(value);
    var finalVal;
    if (val >= 125000000) {
      finalVal = val / 10000000 + ' Cr';
    } else if (val >= 10000000) {
      finalVal = val / 10000000 + ' Cr';
    } else if (val >= 150000) {
      finalVal = val / 100000 + ' L';
    } else if (val >= 100000) {
      finalVal = val / 100000 + ' L';
    } else if (val >= 1000) finalVal = val / 1000 + ' K';
    else if (val == 0) finalVal = 0;
    return finalVal;
  }
}
