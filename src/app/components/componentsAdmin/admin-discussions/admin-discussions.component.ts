import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-discussions', templateUrl: './admin-discussions.component.html', styleUrls: ['./admin-discussions.component.scss'], standalone: false })
export class AdminDiscussionsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Discussions Utilisateurs', active: true }];
  searchTerm = ''; statusFilter = 'all';
  discussions = [
    { id: 1, sujet: 'Question sur le deal Hammamet', participants: ['Ali Ben Ammar', 'Support BigDeals'], nbMessages: 5, date: '2024-01-10', statut: 'ouvert' },
    { id: 2, sujet: 'Problème activation premium', participants: ['Sami Trabelsi', 'Support BigDeals'], nbMessages: 3, date: '2024-02-15', statut: 'résolu' },
    { id: 3, sujet: 'Remboursement commande', participants: ['Fatma Khaled', 'Support BigDeals'], nbMessages: 8, date: '2024-03-01', statut: 'ouvert' },
    { id: 4, sujet: 'Signalement annonce frauduleuse', participants: ['Karim Mansouri', 'Admin'], nbMessages: 2, date: '2024-03-15', statut: 'escaladé' },
  ];
  get filtered() { return this.discussions.filter(d => (!this.searchTerm || d.sujet.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || d.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'résolu' ? 'bg-success-subtle text-success' : s === 'escaladé' ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning'; }
  ngOnInit(): void {}
}
