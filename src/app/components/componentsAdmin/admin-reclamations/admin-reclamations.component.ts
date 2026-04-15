import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-reclamations', templateUrl: './admin-reclamations.component.html', styleUrls: ['./admin-reclamations.component.scss'], standalone: false })
export class AdminReclamationsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Réclamations', active: true }];
  searchTerm = ''; statusFilter = 'all';
  reclamations = [
    { id: 'REC-001', utilisateur: 'Ali Ben Ammar', sujet: 'Annonce non conforme', date: '2024-01-10', statut: 'ouvert', priorite: 'haute' },
    { id: 'REC-002', utilisateur: 'Sami Trabelsi', sujet: 'Problème de paiement', date: '2024-01-15', statut: 'en cours', priorite: 'haute' },
    { id: 'REC-003', utilisateur: 'Fatma Khaled', sujet: 'Deal expiré affiché', date: '2024-02-01', statut: 'résolu', priorite: 'moyenne' },
    { id: 'REC-004', utilisateur: 'Karim Mansouri', sujet: 'Impossible de modifier profil', date: '2024-02-15', statut: 'ouvert', priorite: 'faible' },
    { id: 'REC-005', utilisateur: 'Leila Bouaziz', sujet: 'Annonce supprimée par erreur', date: '2024-03-01', statut: 'résolu', priorite: 'haute' },
  ];
  get filtered() { return this.reclamations.filter(r => (!this.searchTerm || r.sujet.toLowerCase().includes(this.searchTerm.toLowerCase()) || r.utilisateur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || r.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'résolu' ? 'bg-success-subtle text-success' : s === 'en cours' ? 'bg-warning-subtle text-warning' : 'bg-danger-subtle text-danger'; }
  getPrioriteClass(p: string) { return p === 'haute' ? 'bg-danger-subtle text-danger' : p === 'moyenne' ? 'bg-warning-subtle text-warning' : 'bg-info-subtle text-info'; }
  ngOnInit(): void {}
}
