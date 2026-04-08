import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ApiServiceService } from '../services/api-service/api-service.service';
import { SessionStorageService } from '../services/web-storage/session-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
   private timeoutId: any;

    constructor(
    private apiService: ApiServiceService,
    private auth: SessionStorageService,
  ) { }

    startTimeout() {
    if (this.auth.getSessionID() && environment.production)
      this.timeoutId = setTimeout(
        () => this.apiService.getLostFromHere(),
        900000
      ); // 15 minutes in milliseconds
  }

  resetTimeout() {
    clearTimeout(this.timeoutId);
    this.startTimeout();
  }
  
}
