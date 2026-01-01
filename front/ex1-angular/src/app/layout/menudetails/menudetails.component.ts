import { Component, OnInit } from '@angular/core';
import { Menu } from '../../dataLayer/models/menu';
import { ActivatedRoute } from '@angular/router';
import { MenuService } from '../../dataLayer/services/menu.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-menudetails',
  standalone: true,
  imports: [CommonModule,FormsModule, SharedModule],
  templateUrl: './menudetails.component.html',
  styleUrls: ['./menudetails.component.css']
})
export class MenudetailsComponent implements OnInit {

  menu: Menu = new Menu();
inputNote: string = ''; // note saisie en string pour pattern [1-5]
  noteInvalid: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private menuService: MenuService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.menuService.getMenuById(id).subscribe({
        next: (data) => this.menu = data,
        error: (err) => console.error('Erreur récupération menu', err)
      });
    }
  }

    onRate() {
  // Vérifier que l'input correspond à [1-5]
  if (!/^[1-5]$/.test(this.inputNote)) {
    this.noteInvalid = true;
    return;
  }
  this.noteInvalid = false;

  const noteNumber = Number(this.inputNote);

  if (this.menu.mark === 0) {
    this.menu.mark = noteNumber;
  } else {
    this.menu.mark = (this.menu.mark + noteNumber) / 2;
  }

  // Mettre à jour dans le fake backend
  this.menuService.updateMenu(this.menu).subscribe({
    next: updated => console.log('Menu mis à jour', updated),
    error: err => console.error(err)
  });

  // Réinitialiser l'input
  this.inputNote = '';
}


}