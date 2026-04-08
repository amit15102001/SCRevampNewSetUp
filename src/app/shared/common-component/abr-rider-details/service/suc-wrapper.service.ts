// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable, switchMap } from 'rxjs';
// import { environment } from '../../../../../environments/environment';

// @Injectable({
//   providedIn: 'root',
// })
// export class SucWrapperService {
//   private token: string | null = null;

//   constructor(private http: HttpClient) { }

//   generateToken(username: string): Observable<any> {
//     const url = 'https://sbiluatposservices.sbilife.co.in/sucwrapper/verify/auth/generate-token';
//     const headers = new HttpHeaders({
//       'x-gateway-key': `${environment.generateKey}`,
//       'Content-Type': 'application/json',
//     });

//     const body = { username };
//     return this.http.post(url, body, { headers });
//   }



//   submitSucCalculation(data: any, username: string): Observable<any> {
//     const url = 'https://sbiluatposservices.sbilife.co.in/sucwrapper/api/wrap/suc';
//     const callApi = (token: string) => {
//       let headers = new HttpHeaders({
//         'x-gateway-key': `${environment.xGatewayKey}`,
//         'username': username,
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`
//       });
//       return this.http.post(url, data, { headers });
//     };
//     return this.generateToken(username).pipe(
//       switchMap((res: any) => {
//         const newToken = res?.token || res?.accessToken || ''; // adjust based on response
//         // this.apiservice.hideLoader(uniqueLoaderId)
//             console.log('Generated token:', newToken);

//         return callApi(newToken);
//       })
//     );
//   }
// }

import { HttpClient, HttpBackend, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SucWrapperService {
  private httpWithoutInterceptor: HttpClient;

  constructor(private http: HttpClient, private httpBackend: HttpBackend) { 
    // This HttpClient bypasses all interceptors
    this.httpWithoutInterceptor = new HttpClient(httpBackend);
  }

  generateToken(username: string): Observable<any> {
    const url = 'https://sbiluatposservices.sbilife.co.in/sucwrapper/verify/auth/generate-token';
    const headers = new HttpHeaders({
      'x-gateway-key': environment.generateKey,
      'Content-Type': 'application/json',
    });
    return this.httpWithoutInterceptor.post(url, { username }, { headers });
  }

  submitSucCalculation(data: any, username: string): Observable<any> {
    const url = 'https://sbiluatposservices.sbilife.co.in/sucwrapper/api/wrap/suc';

    return this.generateToken(username).pipe(
      switchMap((res: any) => {
        // pick the token from response and clean it
        const token = (res?.token || res?.accessToken || '').trim().replace(/"/g, '');
        const headers = new HttpHeaders({
          'x-gateway-key': environment.xGatewayKey,
          'username': username,
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        });

        // Use the HttpClient without interceptors
        return this.httpWithoutInterceptor.post(url, data, { headers });
      })
    );
  }
}
