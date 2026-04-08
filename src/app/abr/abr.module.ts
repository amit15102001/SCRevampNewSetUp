import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AbrRoutingModule } from './abr-routing.module';
import { AbrRiderComponent } from './abr-rider.component';
import { AbrRiderAdditionComponent } from './abr-rider-addition/abr-rider-addition.component';
import { AbrRiderStatusComponent } from './abr-rider-status/abr-rider-status.component';
import { SharedModuleModule } from "../shared/shared-module.module";


@NgModule({
  declarations: [
    AbrRiderComponent,
    AbrRiderAdditionComponent,
    AbrRiderStatusComponent,
  ],
  imports: [
    CommonModule,
    AbrRoutingModule,
    SharedModuleModule
],
})
export class AbrModule {
 
 }
