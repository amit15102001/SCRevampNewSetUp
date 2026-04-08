import { Component, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';
import { NavMenuService } from '../../services/nav-menu/nav-menu.service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {

   isPostLogin = false;
  userDetail: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  constructor(private navmenu: NavMenuService) {}

  openRightNav() {
    this.navmenu.open();
  }
}
