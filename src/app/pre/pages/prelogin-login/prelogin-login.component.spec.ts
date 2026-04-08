import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreloginLoginComponent } from './prelogin-login.component';

describe('PreloginLoginComponent', () => {
  let component: PreloginLoginComponent;
  let fixture: ComponentFixture<PreloginLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreloginLoginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreloginLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
