import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservationComponent } from './reservation.component';
import { ListreservationComponent } from './listreservation/listreservation.component';

const routes: Routes = [
  { path: '', component: ReservationComponent },
  {path : 'list', component:ListreservationComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
