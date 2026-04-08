import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SharedTdsDocumentService {
  constructor() {}

  private submitActionBehaviorSubject = new BehaviorSubject<any>("");
  submitActionBehaviorSubjectObservable =
    this.submitActionBehaviorSubject.asObservable();

  sharedSubmitActionObject(isSubmit: any) {
    this.submitActionBehaviorSubject.next(isSubmit);
  }
}
