import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToolsAndCalculatorsRoutingModule } from './tools-and-calculators-routing.module';
import { ToolsAndCalculatorsComponent } from './tools-and-calculators.component';


@NgModule({
  declarations: [
    ToolsAndCalculatorsComponent
  ],
  imports: [
    CommonModule,
    ToolsAndCalculatorsRoutingModule
  ]
})
export class ToolsAndCalculatorsModule { }
