import { Component, OnInit } from '@angular/core';
import { Menu } from '../../../dataLayer/models/menu';
import { MenuService } from '../../../dataLayer/services/menu.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-addmenu',
  templateUrl: './addmenu.component.html',
  styleUrl: './addmenu.component.css'
})
export class AddmenuComponent implements OnInit {
  menu=new Menu()
  constructor(private menuService: MenuService) {}
    ngOnInit(): void {
  }

  addMenu() {
    this.menuService.addMenu(this.menu).subscribe({
      next: (addedMenu) => {
        console.log('Menu ajouté', addedMenu);
    this.menu=new Menu()
      },
      error: (err) => console.error('Erreur lors de l\'ajout du menu', err)
    });
  }




imageError: boolean = false;

onImageSelected(event: any) {
  const file = event.target.files[0];

  if (!file) {
    this.imageError = true;
    return;
  }

  this.imageError = false;

  const reader = new FileReader();
  reader.onload = () => {
    this.menu.image = reader.result as string; // base64
  };
  reader.readAsDataURL(file);
}

}
