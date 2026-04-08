import { Injectable } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class RouteParamsService {
  loginType: string = "";

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  getDataFromURL(key: any) {
    var queryString = decodeURIComponent(window.location.search);
    queryString = queryString.substring(1);
    var queries: any = queryString.split("&");
    if (queries[0] !== null && queries[0] !== "" && queries[0] !== undefined) {
      return JSON.parse(queries[0].split(key).pop());
    }
  }

  navigateToLink(service: any) {
    if (service.link) {
      this.router.navigate([service.link], { relativeTo: this.route });
    } else if (service.href) {
      window.location.href = service.href;
    }
  }

  navigate = (url: any, params?: any) => {
    if (params != undefined && params != null && params != '') {
      this.router.navigate([url], {
        queryParams: JSON.parse(params)
      })
    }
    else this.router.navigate([url])
  }

  navigateByState = (url: any, params?: any, state?: any) => {
    if (params != undefined && params != null && params != '') {
      if (state != undefined && state != null && state != '') {
        this.router.navigate([url], {
          queryParams: JSON.parse(params),
          state: JSON.parse(state)
        })
      } else {
        this.router.navigate([url], {
          queryParams: JSON.parse(params)
        })
      }
    }
    else this.router.navigate([url])
  }

  getPolicyNumFromURL(key: any) {
    return new Promise((resolve, reject) => {
      this.route.queryParams.subscribe((params: any) => {
        if (params?.[key] != undefined && params?.[key] != null) {
          resolve(params?.[key]);
        }
      });
    });
  }

  redirectToPostLoginHome = () => {
    this.router.navigate(["/post/home"]);

  };

  redirectToPreLoginHome = () => {
    this.router.navigate(["/"]);
  };
  redirectToHome = (loginType?: any) => {
    

    if (loginType == "post") {
      this.redirectToPostLoginHome()
    } else {
      this.redirectToPreLoginHome();
    }

  };

  redirectToCamp = () => {
    this.router.navigate(["/campaign/avail-loan"]);

  };

  redirectToChangeMpin = () => {
    this.router.navigate(["/post/change-mpin"]);
  };
}
