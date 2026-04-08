import { Injectable } from "@angular/core";
import { Route } from "@angular/router";
import { Observable, of } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class PreloadService {
  constructor() {}
  preload(route: Route, load: Function): Observable<any> {
    return route.data && route.data["preload"] ? load() : of(null);
  }
}
