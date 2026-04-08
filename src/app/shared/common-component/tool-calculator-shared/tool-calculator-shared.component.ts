import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-tool-calculator-shared',
  standalone: false,
  templateUrl: './tool-calculator-shared.component.html',
  styleUrl: './tool-calculator-shared.component.scss',
})
export class ToolCalculatorSharedComponent implements OnInit {
  toolsNcalList: any[] = [];
  readonly DEFAULT_ICON = 'assets/images/email.png';

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.toolsNcalList = [
      {
        message: 'HLV Calculator',
        url: 'https://www.sbilife.co.in/tools-calculators/hlv-calculator',
        icon: 'assets/images/svgicons/HLV-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/hlv-calculator')
      },
      // {
      //   message: 'Need Analysis Planner',
      //   url: 'https://needassessment.sbilife.co.in/Solution/NavigateToLandingPage?UserTypeid=4',
      //   icon: 'assets/images/svgicons/Need-analysis-01.svg',
      //   action: () =>
      //   (window.location.href =
      //     'https://needassessment.sbilife.co.in/Solution/NavigateToLandingPage?UserTypeid=4')
      // },
      {
        message: 'Retirement Planner',
        url: 'https://www.sbilife.co.in/tools-calculators/retirement-planner',
        icon: 'assets/images/svgicons/Retirement-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/retirement-planner')
      },
      {
        message: 'Child Education Planner',
        url: 'https://www.sbilife.co.in/tools-calculators/child-education-planner',
        icon: 'assets/images/svgicons/Child-edu-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/child-education-planner')
      },
      {
        message: 'Power of compounding',
        url: 'https://www.sbilife.co.in/tools-calculators/compound-interest-calculator',
        icon: 'assets/images/svgicons/family-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/compound-interest-calculator')
      },
      {
        message: 'BMI Calculator',
        url: 'https://www.sbilife.co.in/tools-calculators/bmi-calculator',
        icon: 'assets/images/svgicons/Health-tax-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/bmi-calculator')
      },
      {
        message: 'Term Insurance calculator',
        url: 'https://www.sbilife.co.in/tools-calculators/term-insurance-calculator',
        icon: 'assets/images/svgicons/Risk-01-01.svg',
        action: () =>
        (window.location.href =
          'https://www.sbilife.co.in/tools-calculators/term-insurance-calculator')
      }
    ];
  }

  onProductSupportLink(item: any) {
    if (item.action) {
      item.action(); // external / window.location
    } else if (item.route) {
      this.router.navigate([item.route]); // internal routing
    }
  }
}
