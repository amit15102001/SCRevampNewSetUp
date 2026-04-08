import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, finalize, switchMap, tap } from 'rxjs';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';
import { NavMenuService } from '../../services/nav-menu/nav-menu.service';
import { Location } from '@angular/common';
import { ProductDataService } from '../../app-string/product-data.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import BaseComponent from 'bootstrap/js/dist/base-component';
import { environment } from '../../../../environments/environment';
import { ENDPOINTS } from '../../utils/endpoints';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { CryptoService } from '../../services/cypto-service/crypto.service';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import { KeyWordSearchService } from '../../services/keyWordSearch/key-word-search.service';
import FuzzySearch from 'fuzzy-search';
declare const $: any;

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isPostLogin = false;
  title: string = '';
  isMenuOpen = false;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  isloginPage: boolean = false;
  ProductPage: boolean = false;
  headerTextCT: string;
  productDetails: any;
  notificationCount: Number = 0;
  customerMobile: any;
  search: string = '';
  searcher!: FuzzySearch<any>;
  dupSearch: any[] = [];
  @ViewChild('searchModal') searchModalRef!: ElementRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private navmenu: NavMenuService,
    private location: Location,
    private productListService: ProductDataService,
    private sessionStorageService: SessionStorageService,
    private as: ApiServiceService,
    private cs: CryptoService,
    private keywordSearches: KeyWordSearchService,
  ) {
    this.router.events.subscribe((event) => {
      // if (event instanceof NavigationEnd) {
      //   this.isPostLogin = event.urlAfterRedirects.startsWith('/post');
      // }
      if (event instanceof NavigationEnd) {
        this.isPostLogin = event.urlAfterRedirects.startsWith('/post');
        // console.log("this.isPostLogin",this.isPostLogin);

        if (
          event.urlAfterRedirects.startsWith('/bi') &&
          this.sessionStorageService.getUserData()
        ) {
          this.isPostLogin = true;
        }
      }
    });
  }

  ngOnInit() {
    this.searcher = new FuzzySearch(
      this.keywordSearches.keywordList,
      ['key', 'value'],
      { caseSensitive: false, sort: true },
    );
    const list = this.sessionStorageService.getNotificationsData() || [];
    this.notificationCount = list.length;

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        let current = this.route.root;

        // Traverse to the deepest child route
        while (current.firstChild) {
          current = current.firstChild;
        }

        // Get title from route data
        this.title = current.snapshot.data['title'];

        if (this.title == 'Login')
          ((this.title = ''), (this.isloginPage = true));
        else this.isloginPage = false;
        const path = this.router.url.split('?')[0];
        // /SmartCare/pre/bi/product
        const segments = path.split('/').filter(Boolean);
        // ["SmartCare", "pre", "bi", "product"]

        const biIndex = segments.indexOf('bi');

        if (biIndex !== -1 && segments[biIndex] === 'bi') {
          this.title = 'Products';
          this.ProductPage = true;
        } else {
          this.ProductPage = false;
          this.headerTextCT = 'Default Header';
        }
      });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeRightPanel() {
    this.isMenuOpen = false;
  }

  goBack() {
    window.history.go(-1);
    // this.location.back()
  }

  openRightNav() {
    this.navmenu.open();
  }

  openLeftNav() {
    this.navmenu.open();
  }

  navigateHome() {
    this.router.navigate(['/']);
    this.as.isFeedBackShow = false;
  }

  openContactUs() {
    if (this.isPostLogin) {
      this.router.navigate(['/post/connect-with-advisor']);
    } else {
      this.router.navigate(['/contact-us']);
    }
  }

  logout() {
    this.customerMobile = this.sessionStorageService.getCustomerMobile();
    let loginBy = sessionStorage.getItem('loginBy');
    let mode: any = sessionStorage.getItem('mode');
    mode = JSON.parse(mode);
    // let userDetails: any = localStorage.getItem('userData');
    let userDetails: any = this.sessionStorageService.getUserData();
    console.log(userDetails);
    userDetails = JSON.parse(userDetails);
    let data = {
      loginBy: loginBy,
      uniqueid: userDetails.UniqueTable[0].Unique_ID,
      type: mode.type,
      mode: mode.mode,
    };
    const uniqueLoaderId = String(Math.random());
    this.as.showLoader(uniqueLoaderId);
    // this.as.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
    //   tap((token: any) => {
    //     let lastUnderscoreIndex = token.token.lastIndexOf('_');
    //     let encryptedToken = '';
    //     let datePart = '';

    //     if (lastUnderscoreIndex !== -1) {
    //       encryptedToken = token.token.substring(0, lastUnderscoreIndex);
    //       datePart = token.token.substring(lastUnderscoreIndex + 1);
    //     }

    //     let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
    //     console.log(dtpr);
    //     sessionStorage.setItem('token', encryptedToken);
    //     sessionStorage.setItem('datePart', datePart);
    //     this.as.setToken(encryptedToken);
    //     this.as.setDateTime(datePart);
    //   }),
    //   switchMap(() => this.as.post(ENDPOINTS.AUTH.LOGOUT, data)),
    //   finalize(() => {
    //     this.as.hideLoader(uniqueLoaderId);
    //   })
    // )
    this.as.post(ENDPOINTS.AUTH.LOGOUT, data).subscribe({
      next: (res) => {
        // this.close();
        this.as.hideLoader(uniqueLoaderId);
        this.as.isFeedBackShow = true;
        this.as.loggedoutCustomerMobile = this.customerMobile;
        this.router.navigate(['']);
        // localStorage.clear();
        sessionStorage.clear();
      },
      error: (err) => {
        // this.close();
        this.as.hideLoader(uniqueLoaderId);
        this.router.navigate(['']);
        localStorage.clear();
        sessionStorage.clear();
        console.log(err);
        let msg = this.cs.decryptKey(
          err.error.text,
          environment.key,
          environment.iv,
        );
        this.displayPopUpComponent.showPopUp(msg);
      },
      complete: () => {},
    });
  }

  //    async LoginPre() {
  //     //  Only run on mobile

  // console.log(Capacitor.isNativePlatform())
  //     if (!Capacitor.isNativePlatform()) {
  //       this.router.navigate(['loginpre']);
  //       return
  //     }
  //     const { value } = await Preferences.get({ key: 'mpin' });

  //   console.log('Stored MPIN:', value);

  //   if (value === null) {
  //     // First install / MPIN not set
  //     this.router.navigate(['/set-mpin']);
  //   } else {
  //     // MPIN already set
  //     this.router.navigate(['/enter-mpin']);
  //   }
  //   }

  async LoginPre() {
    //  Only run on mobile

    console.log(Capacitor.isNativePlatform());
    if (!Capacitor.isNativePlatform()) {
      this.router.navigate(['loginpre']);
      return;
    }
    const userInfo = await SecureStoragePlugin.get({ key: 'UserInfo' }).catch(
      () => null,
    );
    const { value } = await Preferences.get({ key: 'mpin' });

    console.log('Stored MPIN:', value);

    // if (value === null) {
    if (!value || !userInfo?.value) {
      // First install / MPIN not set
      // this.router.navigate(['/set-mpin']);
      this.router.navigate(["/loginpre"])
    } else {
      // MPIN already set
      this.router.navigate(['/enter-mpin']);
    }
  }

  onInputChange(event: any) {
    const inputValue = event.target.value.toLowerCase().trim();
    this.search = inputValue;
    if (inputValue) {
      this.dupSearch = this.searcher.search(inputValue);
    } else {
      this.dupSearch = [];
    }
  }

  resetSearchBox(item: any) {
    if (
      item?.key[0].includes('upload maturity') ||
      item?.key[0].includes('claims benefit docs')
    ) {
      window.location.href =
        'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity';
    } else {
      this.router.navigate([item?.value]);
    }

    this.search = '';
    this.dupSearch = [];
    const input = document.getElementById('searchInput') as HTMLInputElement;
    if (input) {
      input.value = '';
    }
    this.closeSearchModal();
  }

  openSearchModal() {
    const modal = new (window as any).bootstrap.Modal(
      this.searchModalRef.nativeElement,
    );
    modal.show();
  }

  closeSearchModal() {
    const modal = (window as any).bootstrap.Modal.getInstance(
      this.searchModalRef.nativeElement,
    );
    modal?.hide();
  }
}
