import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-cities', templateUrl: './admin-cities.component.html', styleUrls: ['./admin-cities.component.scss'], standalone: false })
export class AdminCitiesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Cities', active: true }];
  searchTerm = ''; statusFilter = 'all'; countryFilter = 'all';
  cities = [
    { id: 1, nom: 'Tunis', country: 'Tunisie', codePostal: '1000', active: true },
    { id: 2, nom: 'Sfax', country: 'Tunisie', codePostal: '3000', active: true },
    { id: 3, nom: 'Sousse', country: 'Tunisie', codePostal: '4000', active: true },
    { id: 4, nom: 'Casablanca', country: 'Maroc', codePostal: '20000', active: true },
    { id: 5, nom: 'Rabat', country: 'Maroc', codePostal: '10000', active: false },
    { id: 6, nom: 'Alger', country: 'Algérie', codePostal: '16000', active: true },
    { id: 7, nom: 'Oran', country: 'Algérie', codePostal: '31000', active: true },
    { id: 8, nom: 'Paris', country: 'France', codePostal: '75000', active: true },
  ];
  get countries() { return [...new Set(this.cities.map(c => c.country))]; }
  get filtered() { return this.cities.filter(c => (!this.searchTerm || c.nom.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && c.active) || (this.statusFilter === 'inactive' && !c.active)) && (this.countryFilter === 'all' || c.country === this.countryFilter)); }
  toggleActive(c: any) { c.active = !c.active; }
  delete(id: number) { this.cities = this.cities.filter(c => c.id !== id); }
  ngOnInit(): void {}
}
