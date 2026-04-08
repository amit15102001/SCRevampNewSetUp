import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class EndSessionService {
  private timeoutDuration: number = 20 * 60 * 1000; // 15 minutes
  private timer: any;
  // private isSessionExpired: boolean = false;
  private readonly STORAGE_KEY = 'session_expiry_time';

  constructor(private router: Router) { }

  startSessionTimer() {
    const expiryTime = sessionStorage.getItem(this.STORAGE_KEY);

    if (expiryTime) {
      const remainingTime = +expiryTime - Date.now();

      if (remainingTime <= 0) {
        this.sessionExpired();
      } else {
        this.setTimer(remainingTime);
      }
    } else {
      this.resetTimer();
    }
  }

  resetTimer() {
    
    clearTimeout(this.timer);

    const newExpiryTime = Date.now() + this.timeoutDuration;
    sessionStorage.setItem(this.STORAGE_KEY, newExpiryTime.toString());

    this.setTimer(this.timeoutDuration);
  }

   private setTimer(duration: number) {
    this.timer = setTimeout(() => this.sessionExpired(), duration);
  }

  sessionExpired() {
    sessionStorage.removeItem(this.STORAGE_KEY);
    this.logout();
  }

  logout() {
    console.log(this.router.url)
    if (this.router.url.includes('/post') && !this.router.url.includes('/loginpre')) {
      sessionStorage.clear();
      localStorage.clear();
      this.router.navigate(['']);
      // alert('Your session has expired. You have been logged out.');
    }
  }

  // startSessionTimer() {
  //   // if (this.isSessionExpired) return; // Prevent starting if the session is already expired
  //   this.resetTimer();
  // }

  // resetTimer() {
  //   // if (this.isSessionExpired) return; // Prevent resetting if the session is expired
  //   clearTimeout(this.timer);
  //   this.timer = setTimeout(() => this.sessionExpired(), this.timeoutDuration);
  //   console.log(this.timer)
  // }

  // sessionExpired() {
  //   // this.isSessionExpired = true;
  //   this.logout();
  // }

  // logout() {
  //   if (!this.router.url.includes('/home')) {
  //     this.router.navigate(['']);
  //     alert('Your session has expired. You have been logged out.');
  //     // this.toastr.error('Your session has expired. You have been logged out.');
      
  //   }
  // }
}
