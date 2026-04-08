import { Injectable } from "@angular/core";
import { GetSimCardsResult, Sim } from "@capgo/capacitor-sim";

@Injectable({
  providedIn: "root",
})
export class SimCardService {
  constructor() {}

  getSimCardNumbers() {
    return new Promise((resolve, reject) => {
      Sim.getSimCards().then((resp: GetSimCardsResult) => {
        if (
          resp.simCards[0].number != null &&
          resp.simCards[0].number != undefined &&
          resp.simCards[0].number != ""
        ) {
          var mobileList: any = resp.simCards;
          mobileList = mobileList.map((item: any) => {
            item.number = item.number.slice(item.number.length - 10);
            return item;
          });
          resolve(mobileList);
        }
      });
    });
  }
}
