import { Component, OnInit } from '@angular/core';
import { Menu } from '../../../dataLayer/models/menu';
import { MenuService } from '../../../dataLayer/services/menu.service';

@Component({
  selector: 'app-listreservation',
  templateUrl: './listreservation.component.html',
  styleUrl: './listreservation.component.css'
})
export class ListreservationComponent implements OnInit {
  reservedMenus: Menu[] = [];
  userId: number = 1;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.menuService.getMenus().subscribe({
      next: menus => {
        this.reservedMenus = menus.filter(menu => menu.reservations?.includes(this.userId));
      },
      error: err => console.error(err)
    });
  }
}
