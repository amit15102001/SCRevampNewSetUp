import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pan-update-success',
  standalone: false,
  templateUrl: './pan-update-success.component.html',
  styleUrl: './pan-update-success.component.scss'
})
export class PanUpdateSuccessComponent {
  @Input() showPanSuccessMSG : string= '';
  constructor(private router: Router) { }
}
