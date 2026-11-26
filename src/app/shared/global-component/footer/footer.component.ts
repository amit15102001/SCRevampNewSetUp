import { Component, Input, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';
import { NavMenuService } from '../../services/nav-menu/nav-menu.service';
import { DeviceService } from '../../device.service';
import { NavigationEnd, Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  @Input() isPostLogin:boolean = false;
  isShow:boolean = true;
  userDetail: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  isAndroid:boolean=false;
  constructor(
    private navmenu: NavMenuService,
    private deviceService:DeviceService,
    private router:Router,
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if(event.urlAfterRedirects.startsWith('/loginpre')){
          this.isShow = false;
        }else{
          this.isShow = true;
        }
      }
    });
    if(Capacitor.getPlatform()==="android"){
      this.isAndroid=true;
    }
  }

  openRightNav() {
    this.navmenu.open();
    this.closeMenuFromFooter();
  }

  closeMenuFromFooter() {
    this.deviceService.triggerCloseMenu();
  }
}
