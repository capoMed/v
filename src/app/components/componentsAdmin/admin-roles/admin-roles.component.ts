import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-roles', templateUrl: './admin-roles.component.html', styleUrls: ['./admin-roles.component.scss'], standalone: false })
export class AdminRolesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Rôles & Permissions', active: true }];
  searchTerm = '';
  roles = [
    { id: 1, nom: 'Admin', description: 'Accès complet à toutes les fonctionnalités', permissions: ['Gérer utilisateurs', 'Gérer annonces', 'Gérer catégories', 'Voir rapports', 'Gérer paiements', 'Gérer SMS'], nbUsers: 2 },
    { id: 2, nom: 'Annonceur', description: 'Publier et gérer ses propres annonces', permissions: ['Créer annonce', 'Modifier annonce', 'Voir statistiques', 'Gérer profil'], nbUsers: 152 },
    { id: 3, nom: 'Visiteur', description: 'Parcourir les annonces et les deals', permissions: ['Voir annonces', 'Voir deals', 'Liker', 'Commenter'], nbUsers: 843 },
  ];
  allPermissions = ['Gérer utilisateurs', 'Gérer annonces', 'Gérer catégories', 'Voir rapports', 'Gérer paiements', 'Gérer SMS', 'Créer annonce', 'Modifier annonce', 'Voir statistiques', 'Gérer profil', 'Voir annonces', 'Voir deals', 'Liker', 'Commenter'];
  get filtered() { return this.roles.filter(r => !this.searchTerm || r.nom.toLowerCase().includes(this.searchTerm.toLowerCase())); }
  hasPermission(role: any, perm: string) { return role.permissions.includes(perm); }
  togglePermission(role: any, perm: string) { const idx = role.permissions.indexOf(perm); if (idx > -1) role.permissions.splice(idx, 1); else role.permissions.push(perm); }
  ngOnInit(): void {}
}
