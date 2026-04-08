import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-pan-update',
  standalone: false,
  templateUrl: './new-pan-update.component.html',
  styleUrl: './new-pan-update.component.scss',
})
export class NewPanUpdateComponent {
@Output() showPanSuccess = new EventEmitter<boolean>();

  constructor(private router: Router) { }

  onClick() {
    this.showPanSuccess.emit(true);
    // this.router.navigate(['/postLogin/pan-update']);
  }
 
}
