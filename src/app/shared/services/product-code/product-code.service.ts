import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ProductCodeService {
  constructor() {}

  getProductCode(num: any) {
    try {
      return num?.substring(0, 2);
    } catch (error) {
      return "";
    }
  }
}
