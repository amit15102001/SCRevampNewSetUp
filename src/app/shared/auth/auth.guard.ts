import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { SessionStorageService } from "../services/web-storage/session-storage.service";

@Injectable({
  providedIn: "root",
})
export class AuthGuard {
  constructor(
    private router: Router,
    private auth: SessionStorageService,
  ) {}
  canActivate() {
    if (this.auth.getSessionID()) {
      return true;
    } else {
      this.router.navigate([""]);
      return false;
    }
  }
}

// import { CanActivateFn } from '@angular/router';
// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };
