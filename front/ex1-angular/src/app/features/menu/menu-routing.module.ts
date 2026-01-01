import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MenuComponent } from './menu.component';
import { AddmenuComponent } from './addmenu/addmenu.component';

const routes: Routes = [
  { path: '', component: MenuComponent },
  { path: 'add', component: AddmenuComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuRoutingModule { }
