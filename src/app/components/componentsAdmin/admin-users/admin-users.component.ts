import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss'],
  standalone: false
})
export class AdminUsersComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Utilisateurs', active: true }];

  searchTerm = '';
  statusFilter = 'all';
  roleFilter = 'all';

  users = [
    { id: 1, nom: 'Ali Ben Ammar', email: 'ali@bigdeals.com', role: 'annonceur', date: '2024-01-15', active: true, premium: true, pro: false },
    { id: 2, nom: 'Sami Trabelsi', email: 'sami@bigdeals.com', role: 'visiteur', date: '2024-02-20', active: true, premium: false, pro: false },
    { id: 3, nom: 'Fatma Khaled', email: 'fatma@bigdeals.com', role: 'annonceur', date: '2024-03-10', active: false, premium: true, pro: true },
    { id: 4, nom: 'Karim Mansouri', email: 'karim@bigdeals.com', role: 'visiteur', date: '2024-04-05', active: true, premium: false, pro: false },
    { id: 5, nom: 'Leila Bouaziz', email: 'leila@bigdeals.com', role: 'annonceur', date: '2024-05-12', active: true, premium: true, pro: true },
    { id: 6, nom: 'Omar Slimani', email: 'omar@bigdeals.com', role: 'visiteur', date: '2024-06-01', active: false, premium: false, pro: false },
  ];

  get filtered() {
    return this.users.filter(u => {
      const matchSearch = !this.searchTerm ||
        u.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchStatus = this.statusFilter === 'all' ||
        (this.statusFilter === 'active' && u.active) ||
        (this.statusFilter === 'inactive' && !u.active);
      const matchRole = this.roleFilter === 'all' || u.role === this.roleFilter;
      return matchSearch && matchStatus && matchRole;
    });
  }

  toggleActive(user: any) { user.active = !user.active; }
  togglePremium(user: any) { user.premium = !user.premium; }
  togglePro(user: any) { user.pro = !user.pro; }
  deleteUser(id: number) { this.users = this.users.filter(u => u.id !== id); }

  ngOnInit(): void {}
}
