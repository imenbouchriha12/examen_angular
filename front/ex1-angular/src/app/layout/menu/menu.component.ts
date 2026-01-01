import { Component, Input, OnChanges, OnInit, SimpleChange, SimpleChanges } from '@angular/core';
import { Menu } from '../../dataLayer/models/menu';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../../dataLayer/services/menu.service'; // <-- chemin vers ton service
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule,SharedModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnChanges {

  @Input() menus: Menu[] = [];
  @Input() showReserveButton: boolean = true;

  approvedMenus: Menu[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['menus']) {
      this.approvedMenus = this.menus.filter(menu => menu.approved);
    }
  }

    constructor(private menuService: MenuService) {}

  // méthode pour récupérer les menus depuis le backend
  getMenus(): void {
    this.menuService.getMenus().subscribe({
      next: (data) => {
        this.menus = data;
        this.approvedMenus = this.menus.filter(menu => menu.approved);
      },
      error: (err) => console.error('Erreur lors de la récupération des menus', err)
    });
  }


  onReserve(menu: Menu) {
    const userId = 1; // Id de l'utilisateur (exemple)

    if (!menu.reservations) {
      menu.reservations = [];
    }

    // Ajouter l'id de l'utilisateur (même plusieurs fois si nécessaire)
    menu.reservations.push(userId);

    // Mettre à jour le menu dans le fake backend
    this.menuService.updateMenu(menu).subscribe({
      next: updated => console.log('Réservation ajoutée', updated),
      error: err => console.error(err)
    });
  }

    onDelete(menu: Menu) {
    if(confirm(`Voulez-vous vraiment supprimer le menu "${menu.title}" ?`)) {
      this.menuService.deleteMenu(menu.id).subscribe({
        next: () => {
          console.log('Menu supprimé !');
          // mettre à jour la liste après suppression
          this.menus = this.menus.filter(m => m.id !== menu.id);
          this.getMenus();
        },
        error: (err) => console.error('Erreur suppression', err)
      });
    }
  }
}
