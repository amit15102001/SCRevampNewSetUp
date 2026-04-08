import { Injectable } from '@angular/core';

import { Router } from '@angular/router';
import { CryptoService } from '../cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RefreshTokenService {

  private token: string | null = null;

  private tokenIssueTime: number | null = null;
  private nextRefreshTime: number | null = null;
  private sessionExpiryTime: number | null = null;
  hasInitialDate!: boolean;
  sessionWatcherRunning!: boolean;
  sessionWatcherInterval: any = null;

  constructor(private cs: CryptoService, private router: Router) {
    this.loadTimeFromStorage();
  }

  loadTimeFromStorage() {
    const dateStr = sessionStorage.getItem('datePart');

    if (!dateStr) {
      this.hasInitialDate = false;
      return;
    }

    this.hasInitialDate = true;

    const dtPart = this.cs.decryptKey(dateStr, environment.key, environment.iv);



    const ts = this.parseDate(dtPart);
    this.tokenIssueTime = ts;

    this.nextRefreshTime = ts + (4 * 60 + 55) * 1000;
    // this.nextRefreshTime = ts + 5 * 1000;

    this.sessionExpiryTime = ts + 20 * 60 * 1000;

    // this.nextRefreshTime = ts + 5 * 1000;

  }

  parseDate(dateStr: string): number {
    const [datePart, timePart, ampm] = dateStr.split(' ');

    const [d, m, y] = datePart.split('/').map(Number);
    let [hh, mm, ss] = timePart.split(':').map(Number);

    if (ampm === 'PM' && hh !== 12) hh += 12;
    if (ampm === 'AM' && hh === 12) hh = 0;

    return new Date(y, m - 1, d, hh, mm, ss).getTime();
  }

  mustRefreshToken(): boolean {
    const now = Date.now();
    return this.nextRefreshTime !== null && now >= this.nextRefreshTime;
  }

  // isSessionExpired(): boolean {
  //   const now = Date.now();
  //   return this.sessionExpiryTime !== null && now >= this.sessionExpiryTime;
  // }


  // sartSessionWatcher() {
  //   if (this.sessionWatcherRunning) {
  //     console.log("Watcher is already runninng, can't start watcher");
  //     return
  //   };


  //   console.log('Watcher starting now...')
  //   this.sessionWatcherRunning = true;

  //   this.sessionWatcherInterval = setInterval(()=>{
  //     if(this.isSessionExpired()) {
  //       alert('Session expired. Please login again');
  //       // this.toaster.warning('Session expired. Please login again');
  //       this.stopSessionWatcher();
  //       localStorage.clear();
  //       sessionStorage.clear();
  //       this.router.navigate(['login']);
  //     }
  //   },30000)
  // }

  stopSessionWatcher() {
    if(this.sessionWatcherInterval) {
      clearInterval(this.sessionWatcherInterval);
      this.sessionWatcherInterval = null
    }
    this.sessionWatcherRunning = false;
  }

  updateStorage(res: any) {
    let lastUnderscoreIndex = res.token.lastIndexOf('_');
    let encryptedToken;
    let datePart;
    if (lastUnderscoreIndex !== -1) {
      encryptedToken = res.token.substring(0, lastUnderscoreIndex);
      datePart = res.token.substring(lastUnderscoreIndex + 1);
    }
    sessionStorage.setItem('token', encryptedToken);
    sessionStorage.setItem('datePart', datePart);

    this.loadTimeFromStorage();
  }

}
