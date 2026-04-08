import { Component } from '@angular/core';

@Component({
  selector: 'app-nps-corner',
  standalone: false,
  templateUrl: './nps-corner.component.html',
  styleUrl: './nps-corner.component.scss',
})
export class NpsCornerComponent {
  constructor() { }

  ngOnInit(): void {
  }

  Proceed() {
    window.location.href = 'https://parivartan.sbilife.co.in/npssite/NPS_Welcome.aspx'
  }
}
