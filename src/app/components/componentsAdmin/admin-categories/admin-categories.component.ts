import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-categories',
  templateUrl: './admin-categories.component.html',
  styleUrls: ['./admin-categories.component.scss'],
  standalone: false
})
export class AdminCategoriesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Catégories', active: true }];
  searchTerm = '';
  statusFilter = 'all';

  categories = [
    { id: 1, titre: 'Immobilier', parent: 'Aucun', image: 'ri-building-line', nbAnnonces: 245, active: true },
    { id: 2, titre: 'Appartements', parent: 'Immobilier', image: 'ri-home-line', nbAnnonces: 142, active: true },
    { id: 3, titre: 'Villas', parent: 'Immobilier', image: 'ri-hotel-line', nbAnnonces: 88, active: true },
    { id: 4, titre: 'High-Tech', parent: 'Aucun', image: 'ri-computer-line', nbAnnonces: 312, active: true },
    { id: 5, titre: 'Smartphones', parent: 'High-Tech', image: 'ri-smartphone-line', nbAnnonces: 178, active: false },
    { id: 6, titre: 'Automobile', parent: 'Aucun', image: 'ri-car-line', nbAnnonces: 204, active: true },
    { id: 7, titre: 'Services', parent: 'Aucun', image: 'ri-service-line', nbAnnonces: 95, active: true },
    { id: 8, titre: 'Voyages', parent: 'Aucun', image: 'ri-plane-line', nbAnnonces: 67, active: false },
  ];

  get filtered() {
    return this.categories.filter(c => {
      const matchSearch = !this.searchTerm || c.titre.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchStatus = this.statusFilter === 'all' || (this.statusFilter === 'active' && c.active) || (this.statusFilter === 'inactive' && !c.active);
      return matchSearch && matchStatus;
    });
  }

  toggleActive(cat: any) { cat.active = !cat.active; }
  delete(id: number) { this.categories = this.categories.filter(c => c.id !== id); }
  ngOnInit(): void {}
}
