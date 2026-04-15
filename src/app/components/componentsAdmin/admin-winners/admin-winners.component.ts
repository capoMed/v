import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-winners', templateUrl: './admin-winners.component.html', styleUrls: ['./admin-winners.component.scss'], standalone: false })
export class AdminWinnersComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Winners', active: true }];
  searchTerm = ''; statusFilter = 'all';
  winners = [
    { id: 1, utilisateur: 'Ali Ben Ammar', prize: 'iPhone 14 Pro', concours: 'Tirage Janvier 2024', date: '2024-01-31', statut: 'livré' },
    { id: 2, utilisateur: 'Fatma Khaled', prize: 'Bon Voyage 5★', concours: 'Tirage Mars 2024', date: '2024-03-31', statut: 'en attente' },
    { id: 3, utilisateur: 'Sami Trabelsi', prize: 'MacBook Air M2', concours: 'Tirage Avril 2024', date: '2024-04-30', statut: 'contacté' },
  ];
  get filtered() { return this.winners.filter(w => (!this.searchTerm || w.utilisateur.toLowerCase().includes(this.searchTerm.toLowerCase()) || w.prize.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || w.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'livré' ? 'bg-success-subtle text-success' : s === 'contacté' ? 'bg-info-subtle text-info' : 'bg-warning-subtle text-warning'; }
  ngOnInit(): void {}
}
