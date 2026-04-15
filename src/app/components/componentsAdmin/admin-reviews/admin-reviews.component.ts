import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-reviews', templateUrl: './admin-reviews.component.html', styleUrls: ['./admin-reviews.component.scss'], standalone: false })
export class AdminReviewsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Reviews', active: true }];
  searchTerm = ''; statusFilter = 'all';
  reviews = [
    { id: 1, annonce: 'Appartement vue sur mer', auteur: 'Sami Trabelsi', note: 5, commentaire: 'Excellent, très belle annonce!', date: '2024-01-20', statut: 'approuvé' },
    { id: 2, annonce: 'iPhone 14 Pro Max', auteur: 'Fatma Khaled', note: 4, commentaire: 'Bon produit, prix raisonnable', date: '2024-02-15', statut: 'approuvé' },
    { id: 3, annonce: 'Golf 7 GTD 2022', auteur: 'Omar Slimani', note: 2, commentaire: 'Description pas claire', date: '2024-03-01', statut: 'en attente' },
    { id: 4, annonce: 'Formation Angular', auteur: 'Leila Bouaziz', note: 5, commentaire: 'Super formation!', date: '2024-03-20', statut: 'signalé' },
  ];
  get filtered() { return this.reviews.filter(r => (!this.searchTerm || r.annonce.toLowerCase().includes(this.searchTerm.toLowerCase()) || r.auteur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || r.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'approuvé' ? 'bg-success-subtle text-success' : s === 'en attente' ? 'bg-warning-subtle text-warning' : 'bg-danger-subtle text-danger'; }
  stars(n: number) { return Array(n).fill(0); }
  ngOnInit(): void {}
}
