import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HashLocationStrategy, LocationStrategy, PathLocationStrategy, registerLocaleData } from '@angular/common';
import { SharedModuleModule } from './shared/shared-module.module';
import { MpinSuccessComponent } from './shared/common-component/mpin-success/mpin-success.component';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { EncryptDecryptAuthInterceptor } from './shared/interceptor/encrypt-decrypt/encrypt-decrypt-interceptor.interceptor';
import { HttpClientModule } from '@angular/common/http';
import { FooterComponent } from './shared/global-component/footer/footer.component';
import { HeaderComponent } from './shared/global-component/header/header.component';
import { PostLoginHeaderComponent } from './shared/common-component/post-login-header/post-login-header.component';
import { authInterceptor } from './shared/interceptor/auth-interceptor/auth.interceptor';
import localeEnIN from '@angular/common/locales/en-IN';
// import { Device } from '@awesome-cordova-plugins/device/ngx';

registerLocaleData(localeEnIN);
@NgModule({
  declarations: [
    AppComponent,
    MpinSuccessComponent,
    FooterComponent,
    HeaderComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    SharedModuleModule,
    HttpClientModule
  ],
  providers: [
      { provide: LOCALE_ID, useValue: 'en-IN' },
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy,
    },
    // provideHttpClient(withInterceptors([authInterceptor])),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: EncryptDecryptAuthInterceptor,
      multi: true,
    },
    // Device
  ],
  bootstrap: [AppComponent],

})
export class AppModule { }
