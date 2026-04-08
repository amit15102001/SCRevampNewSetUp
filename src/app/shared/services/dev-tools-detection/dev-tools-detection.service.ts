import { Injectable, NgZone } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class DevtoolsDetectionService {
  private threshold = 500; // Threshold value for detecting dev tools

  constructor(private ngZone: NgZone) {
    if (environment.production) {
      this.checkWindowSize();
      window.addEventListener("resize", () =>
        this.ngZone.run(() => this.checkWindowSize()),
      );
      window.addEventListener("contextmenu", this.disableEvent);
      window.addEventListener("keydown", this.disableKeyEvents);
    }
  }

  private checkWindowSize(): void {
    if (
      window.outerWidth - window.innerWidth > this.threshold ||
      window.outerHeight - window.innerHeight > this.threshold
    ) {
      alert("Developer tools are open. Please close them to continue.");
      this.redirectToGoogle();
    }
  }

  private disableEvent(event: Event): void {
    event.preventDefault();
  }

  private disableKeyEvents(event: KeyboardEvent): void {
    const forbiddenKeys = ["F12", "I", "J", "K", "U", "Shift"];
    if (forbiddenKeys.includes(event.key) && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
    } else if (
      event.key === "F12" ||
      (event.key === "I" && event.ctrlKey && event.shiftKey) ||
      (event.metaKey && event.altKey)
    ) {
      event.preventDefault();
    }
  }

  private redirectToGoogle(): void {
    window.location.replace("https://www.google.com");
  }
}
