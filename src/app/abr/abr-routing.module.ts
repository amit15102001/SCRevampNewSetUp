import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AbrRiderComponent } from './abr-rider.component';
import { AbrRiderAdditionComponent } from './abr-rider-addition/abr-rider-addition.component';
import { AbrRiderStatusComponent } from './abr-rider-status/abr-rider-status.component';

const routes: Routes = [
  {
    path: '',
    component: AbrRiderComponent,
    children: [
      {
        path: '',
        component: AbrRiderAdditionComponent,
        data: { title: 'Apply for Rider', },
      },
      {
        path: 'abr-status',
        component: AbrRiderStatusComponent,
        data: { title: 'Track Rider' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AbrRoutingModule {}
