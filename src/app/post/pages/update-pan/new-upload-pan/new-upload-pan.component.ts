import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-upload-pan',
  standalone: false,
  templateUrl: './new-upload-pan.component.html',
  styleUrl: './new-upload-pan.component.scss'
})
export class NewUploadPanComponent {
  constructor(private router: Router) { }

  onClick() {
    this.router.navigate(['/post/pan-update']);
  }
}
