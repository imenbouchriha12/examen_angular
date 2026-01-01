import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './layout/home/home.component';
import { NotfoundComponent } from './layout/notfound/notfound.component';
import { MenudetailsComponent } from './layout/menudetails/menudetails.component';

const routes: Routes = [
  {path:'home', component:HomeComponent},
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path: 'details/:id', component: MenudetailsComponent},
  { path: 'reservation', loadChildren: () => import('./features/reservation/reservation.module').then(m => m.ReservationModule) }, 
  { path: 'menu', loadChildren: () => import('./features/menu/menu.module').then(m => m.MenuModule) },
  {path: '**', component:NotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
