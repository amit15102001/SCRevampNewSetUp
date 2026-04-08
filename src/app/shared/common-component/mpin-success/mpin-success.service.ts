import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";

@Injectable({ providedIn: 'root' })
export class MpinService {

  // store last event so new subscribers (parent after navigation) receive it
  private triggerMpinLoginMethod = new BehaviorSubject<boolean>(false);

  triggerMpinLoginMethod$ = this.triggerMpinLoginMethod.asObservable();

  triggerLoginMpinMethod() {
    this.triggerMpinLoginMethod.next(true);
  }

  resetTrigger() {
    this.triggerMpinLoginMethod.next(false);
  }
}

