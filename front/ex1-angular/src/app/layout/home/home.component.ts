import { Component, OnInit } from '@angular/core';
import { Menu } from '../../dataLayer/models/menu';
import { MenuService } from '../../dataLayer/services/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
   menus: Menu[] = [];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.getMenus();
  }

  getMenus(): void {
    this.menuService.getMenus().subscribe({
      next: menus => {
        this.menus = menus.filter(menu => menu.approved);
      },
      error: err => console.error(err)
    });
  }
}