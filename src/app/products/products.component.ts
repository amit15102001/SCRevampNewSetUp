import { Component, ViewEncapsulation,OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouteParamsService } from "../shared/services/route-params/route-params.service";
import { SessionStorageService } from "../shared/services/web-storage/session-storage.service";

@Component({
    selector: "app-products",
    templateUrl: "./products.component.html",
    styleUrls: ["./products.component.scss"],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class ProductsComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    public routerParamsService: RouteParamsService,
    private sessionStorageService: SessionStorageService,
  ) {}

  ngOnInit() {
    
    this.getDataFormRoute();
  }

  getDataFormRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.isAdvisor != undefined && params.isAdvisor != null) {
        console.log(params.isAdvisor);
        if (params.isAdvisor == "true") {
          this.sessionStorageService.setItemInSessionStorage("isAdvisor", true);
        }
      }
    });
  }
}
