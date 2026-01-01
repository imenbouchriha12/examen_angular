import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationRoutingModule } from './reservation-routing.module';
import { ReservationComponent } from './reservation.component';
import { ListreservationComponent } from './listreservation/listreservation.component';
import { MenuComponent } from "../../layout/menu/menu.component";


@NgModule({
  declarations: [
    ReservationComponent,
    ListreservationComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    MenuComponent
]
})
export class ReservationModule { }
