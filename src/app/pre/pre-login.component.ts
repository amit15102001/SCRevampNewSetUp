import { Component } from '@angular/core';
import { ApiServiceService } from '../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-pre-login',
  standalone: false,
  templateUrl: './pre-login.component.html',
  styleUrl: './pre-login.component.scss'
})
export class PreLoginComponent {

  constructor(
    public apiService: ApiServiceService,
  ) {
  }

  ngOnInit(): void {
    console.clear()
    console.log(this.apiService.get104AuthKey());
    console.log(this.apiService.isFeedBackShow);
    console.log(this.apiService.loggedoutCustomerMobile);
  }
}