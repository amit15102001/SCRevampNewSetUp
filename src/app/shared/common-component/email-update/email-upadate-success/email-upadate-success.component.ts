import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';

@Component({
  selector: 'app-email-upadate-success',
  standalone: false,
  templateUrl: './email-upadate-success.component.html',
  styleUrl: './email-upadate-success.component.scss',
})
export class EmailUpadateSuccessComponent {
constructor(private router: Router,    private sessionStorageService: SessionStorageService,
){}
  goToHome(): void {
 let custId = this.sessionStorageService.getCustomerId();

 console.log("custId",custId);
 
    if(custId){
      this.router.navigate(['post/home']);
    }else{
      this.router.navigate(['/']);
    }

  }
}
