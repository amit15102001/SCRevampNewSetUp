import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';


@Injectable({
  providedIn: 'root'
})
export class mobileOnlyGuard implements CanActivate {
 
    constructor(private router: Router) {}

   canActivate(): boolean {

    const platform = Capacitor.getPlatform();

    if (platform === 'android' || platform === 'ios') {
      return true; // allow in mobile app
    }

    // block in browser
    alert('This page is only accessible in the mobile app');

    this.router.navigate(['/home']);
    return false;
  }
};
