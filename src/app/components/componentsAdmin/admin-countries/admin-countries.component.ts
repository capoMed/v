import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-countries',
  templateUrl: './admin-countries.component.html',
  styleUrls: ['./admin-countries.component.scss'],
  standalone: false
})
export class AdminCountriesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Countries', active: true }];
  searchTerm = '';
  statusFilter = 'all';

  countries = [
    { id: 1, nom: 'Tunisie', code: 'TN', drapeau: '🇹🇳', nbVilles: 24, active: true, premium: true, pro: false },
    { id: 2, nom: 'Maroc', code: 'MA', drapeau: '🇲🇦', nbVilles: 18, active: true, premium: false, pro: false },
    { id: 3, nom: 'Algérie', code: 'DZ', drapeau: '🇩🇿', nbVilles: 30, active: true, premium: true, pro: true },
    { id: 4, nom: 'France', code: 'FR', drapeau: '🇫🇷', nbVilles: 50, active: true, premium: true, pro: true },
    { id: 5, nom: 'Belgique', code: 'BE', drapeau: '🇧🇪', nbVilles: 10, active: false, premium: false, pro: false },
    { id: 6, nom: 'Allemagne', code: 'DE', drapeau: '🇩🇪', nbVilles: 15, active: true, premium: false, pro: false },
  ];

  get filtered() {
    return this.countries.filter(c => {
      const matchSearch = !this.searchTerm || c.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) || c.code.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchStatus = this.statusFilter === 'all' || (this.statusFilter === 'active' && c.active) || (this.statusFilter === 'inactive' && !c.active);
      return matchSearch && matchStatus;
    });
  }

  toggleActive(c: any) { c.active = !c.active; }
  togglePremium(c: any) { c.premium = !c.premium; }
  togglePro(c: any) { c.pro = !c.pro; }
  delete(id: number) { this.countries = this.countries.filter(c => c.id !== id); }
  ngOnInit(): void {}
}
