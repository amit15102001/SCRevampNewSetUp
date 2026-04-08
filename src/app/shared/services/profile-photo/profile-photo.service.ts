import { Injectable } from "@angular/core";
import { LocalStorageService } from "../web-storage/local-storage.service";
import { SessionStorageService } from "../web-storage/session-storage.service";


@Injectable({
  providedIn: "root",
})
export class ProfilePhotoService {
  defaultProfilePicURL = "assets/Images/user-icon.png";
  globalProfilePhoto: string = this.defaultProfilePicURL;
  globalHolderName: string = "";
  customerMobile: string = "";
  initials!: Array<String>;

  constructor(
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
  ) {
    this.globalHolderName = this.sessionStorageService.getHolderName();
    this.customerMobile = this.sessionStorageService.getCustomerMobile();
  }

  getProfilePhoto() {
    this.globalHolderName = this.sessionStorageService.getHolderName();
    this.initials = this.globalHolderName.split(" ").map((n) => n[0]);
    this.customerMobile = this.sessionStorageService.getCustomerMobile();
    const profilePhotos: any = this.localStorageService.getProfilePhotos();
    return profilePhotos?.[this.customerMobile];
  }

  createProfilePhotoURL(profilePhoto: any) {
    return profilePhoto?.base64
      ? `data:image/${profilePhoto.fileExt};base64,${profilePhoto.base64}`
      : this.defaultProfilePicURL;
  }

  getProfilePhotoURL() {
    const profilePhoto: any = this.getProfilePhoto();
    return this.createProfilePhotoURL(profilePhoto);
  }

  saveProfilePhoto(profilePhotoData: any) {
    const profilePhotos: any = this.localStorageService.getProfilePhotos();
    profilePhotos[this.customerMobile] = profilePhotoData;
    localStorage.setItem("profilePhotos", JSON.stringify(profilePhotos));
  }

  removeProfilePhoto() {
    var profilePhotos = this.localStorageService.getProfilePhotos();
    delete profilePhotos[this.customerMobile];
    localStorage.setItem("profilePhotos", JSON.stringify(profilePhotos));
  }
}
