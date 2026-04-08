import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NavMenuService {
  constructor(private router: Router) {}

  private rightNavState = new BehaviorSubject<boolean>(false);
  rightNav$ = this.rightNavState.asObservable();

  private userState = new BehaviorSubject<any>(null);
  user$ = this.userState.asObservable();

  setUser(user: any) {
    this.userState.next(user);
  }

  clearUser() {
    this.userState.next(null);
  }

  // open() {
  //   this.rightNavState.next(true);
  // }
  open() {
    this.rightNavState.next(true);
    if (this.router.url.includes('/post/home')) {
      history.pushState(null, '');
    }
  }

  close() {
    this.rightNavState.next(false);
  }

  toggle() {
    this.rightNavState.next(!this.rightNavState.value);
  }
  get isRightNavOpen(): boolean {
    return this.rightNavState.value;
  }
}
