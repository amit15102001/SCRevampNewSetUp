import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MpinService } from './mpin-success.service';

@Component({
  selector: 'app-mpin-success',
  standalone: false,
  templateUrl: './mpin-success.component.html',
  styleUrl: './mpin-success.component.scss'
})
export class MpinSuccessComponent {


    constructor(private router:Router, private mpinServ: MpinService){}

     navigatetompinlogin(){
       this.router.navigate(['/loginpre']).then(()=>{
        this.mpinServ.triggerLoginMpinMethod();
       }); 
     }
 
}
