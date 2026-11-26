import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { NavMenuService } from '../../../shared/services/nav-menu/nav-menu.service';
import { Location } from '@angular/common';
import { DeviceService } from '../../../shared/device.service';


@Component({
  selector: 'app-main-menu',
  standalone: false,
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.scss',
})
export class MainMenuComponent {
  isOpen = false;
  isUsefulLinksOpen = false;
  isKnowledgeOpen = false;
  showMenu = true;
  @Input() resetMenu = false;
  @Output() closeMenu = new EventEmitter<void>();
  constructor(
    private router: Router,
    private location: Location,
        private deviceService:DeviceService

    // private navmenu: NavMenuService,
  ) {
    // this.navmenu.rightNav$.subscribe(state => {
    //   this.isOpen = state;
    // });
    // this.router.events.subscribe(event => {
    //   if (event instanceof NavigationStart) {
    //     this.hideMenu();
    //     // this.showMenu = false;
    //   }
    // });
  }
  ngOnInit() {
    this.location.subscribe(() => {
      if (this.showMenu) {
        this.hideMenu();
      }
    });

      this.deviceService.closeMenu$.subscribe(() => {
    this.hideMenu();
  });
  }

  hideMenu() {
    this.showMenu = false;
    this.closeMenu.emit();
  }
  // close() {
  //
  //   this.navmenu.close();
  // }
  ngOnChanges() {
    // if (this.resetMenu) {
    //   this.showMenu = true;
    // }
    if (this.resetMenu) {
      this.showMenu = true;

      // //  Push history when menu opens
      // history.pushState(null, '');
      if (this.router.url.includes('/post/home')) {
        history.pushState(null, '');
      }
    }
  }

  toggleKnowledge() {
    this.isKnowledgeOpen = !this.isKnowledgeOpen;
    if (this.isKnowledgeOpen) {
      this.isUsefulLinksOpen = false;
    }
  }

  toggleUsefulLinks() {
    this.isUsefulLinksOpen = !this.isUsefulLinksOpen;
    if (this.isUsefulLinksOpen) {
      this.isKnowledgeOpen = false;
    }
  }

  navigateToReferFriend() {
   
    this.showMenu = false;
    this.closeMenu.emit();

    this.router.navigate(['post/refer-friend']);
  }
  navigateToPaisaGenie() {
    this.showMenu = false;
    this.closeMenu.emit();
    this.router.navigate(['post/paisa-genie']);
  }
  navigateToTS() {
    this.showMenu = false;
    this.closeMenu.emit();
    this.router.navigate(['post/tools-and-calculator']);
  }

   navigateToHomepage() {
    this.showMenu = false;
    this.closeMenu.emit();
    this.router.navigate(['post/home']);
  }
  navigateToPolicyGuidence() {
    this.closeMenu.emit();
    this.router.navigate(['post/policy-holder-guide']);
  }

  navigateToTransactpage() {
    this.showMenu = false;
    this.closeMenu.emit();
    this.router.navigate(['post/transact-now']);
  }
    navigateToProductpage() {
    this.showMenu = false;
    this.closeMenu.emit();
    this.router.navigate(['post/bi']);
  }
}
