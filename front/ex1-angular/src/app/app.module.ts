import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { HomeComponent } from './layout/home/home.component';
import { NotfoundComponent } from './layout/notfound/notfound.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MenuComponent } from "./layout/menu/menu.component";
import { MenudetailsComponent } from './layout/menudetails/menudetails.component';

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    HomeComponent,
    NotfoundComponent  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MenuComponent,
    MenudetailsComponent

    
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
