import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { CryptoService } from '../../services/cypto-service/crypto.service';
import { of } from "rxjs";
import { switchMap } from "rxjs/operators";
import { Router } from "@angular/router";
import { TokenGenerator } from "../../utils/token-generator.util";
import { RefreshTokenService } from "../../services/referashe_token/refresh-token.service";
import { ENDPOINTS } from "../../utils/endpoints";
import { ApiServiceService } from '../../services/api-service/api-service.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // const cs = inject(CryptoService);

  // let headers = req.headers;

  // if (req.url.includes('token')) {
  //   const customToken = TokenGenerator.generateCustomeToken();
  //   const encrypted = cs.encryptKey(customToken, environment.key, environment.iv);
  //   headers = headers.set('Auth_Token', encrypted);
  // } else {
  //   const tokenDate = TokenGenerator.generateTokenDate();
  //   headers = headers.set('HashValue', tokenDate);
  // }

  // return next(req.clone({ headers }));
  const tknService = inject(RefreshTokenService);
    const apiService = inject(ApiServiceService);
    const router = inject(Router);

    const token = TokenGenerator.generateTokenForPostAPI();

    let modifiedReq = req;
    let currentRoute = router.url;

    const shouldExclude = environment.excludedEndpoints.some(endpoint => {
        return req.url.includes(endpoint);
    });

    if (shouldExclude) {
        return next(modifiedReq);
    }

    if(currentRoute.startsWith('/login')) { 
        if (token) {
            modifiedReq = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`
                }
            });
        }

        return next(modifiedReq);
    }

    // if (tknService.isSessionExpired()) {
    //     alert('Session Expired');
    //     localStorage.clear();
    //     sessionStorage.clear();
    //     location.reload();
    //     return of() as any;
    // }

    if (token) {
        modifiedReq = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    if (tknService.mustRefreshToken()) {

        console.log('Auto refresh triggred');

        return apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
            switchMap((res: any) => {

                tknService.updateStorage(res);
                let lastUnderscoreIndex = res.token.lastIndexOf('_');
                let encryptedToken;
                if (lastUnderscoreIndex !== -1) {
                    encryptedToken = res.token.substring(0, lastUnderscoreIndex);
                }

                const newToken = encryptedToken;

                return next(
                    modifiedReq.clone({
                        setHeaders: {
                            Authorization: `Bearer ${newToken}`
                        }
                    })
                )
            })
        )
    }
    return next(modifiedReq);
};
