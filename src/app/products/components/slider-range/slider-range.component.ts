import { Component, Input } from "@angular/core";
import { PremiumCalculatorService } from "../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-slider-range",
    templateUrl: "./slider-range.component.html",
    styleUrls: ["./slider-range.component.css"],
    standalone: false
})
export class SliderRangeComponent {
  @Input() minSALimit: any;
  @Input() maxSALimit: any;

  constructor(public premCalc: PremiumCalculatorService) {}
}
