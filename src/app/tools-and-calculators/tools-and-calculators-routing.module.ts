import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ToolsAndCalculatorsComponent } from './tools-and-calculators.component';

const routes: Routes = [{ path: '', component: ToolsAndCalculatorsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ToolsAndCalculatorsRoutingModule { }
