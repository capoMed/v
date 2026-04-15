import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-transport', templateUrl: './admin-transport.component.html', styleUrls: ['./admin-transport.component.scss'], standalone: false })
export class AdminTransportComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Transports', active: true }];
  searchTerm = '';
  transports = [
    { id: 1, zone: 'Grand Tunis', cout: 7.00, duree: '1-2 jours', typesVehicule: 'Moto / Voiture', active: true },
    { id: 2, zone: 'Nord (Bizerte, Nabeul)', cout: 10.00, duree: '2-3 jours', typesVehicule: 'Camionnette', active: true },
    { id: 3, zone: 'Centre (Sousse, Sfax)', cout: 12.00, duree: '2-3 jours', typesVehicule: 'Camionnette', active: true },
    { id: 4, zone: 'Sud (Gabès, Médenine)', cout: 15.00, duree: '3-4 jours', typesVehicule: 'Camion', active: false },
    { id: 5, zone: 'International', cout: 35.00, duree: '5-10 jours', typesVehicule: 'Avion / Bateau', active: true },
  ];
  get filtered() { return this.transports.filter(t => !this.searchTerm || t.zone.toLowerCase().includes(this.searchTerm.toLowerCase())); }
  toggleActive(t: any) { t.active = !t.active; }
  delete(id: number) { this.transports = this.transports.filter(t => t.id !== id); }
  ngOnInit(): void {}
}
