import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-marketplace-list',
  templateUrl: './marketplace-list.component.html',
  styleUrls: ['./marketplace-list.component.scss'],
  standalone: false
})
export class MarketplaceListComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  type: 'ads' | 'deals' = 'ads';
  
  items = [
    { title: 'Appartement de standing', location: 'Gammarth', price: '2,500 DT / mois', image: 'https://img.freepik.com/free-photo/luxury-bedroom-design_23-2148858164.jpg' },
    { title: 'PC Gamer RTX 4090', location: 'Tunis', price: '8,500 DT', image: 'https://img.freepik.com/free-photo/powerful-gaming-computer-neon-lights_23-2149021424.jpg' },
    { title: 'Coffee Shop à Vendre', location: 'Sousse', price: '120,000 DT', image: 'https://img.freepik.com/free-photo/interior-cafe-shop_23-2148560309.jpg' }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.updateView();

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateView();
    });
  }

  updateView(): void {
    const path = window.location.pathname;
    this.type = path.includes('deals') ? 'deals' : 'ads';
    
    this.breadCrumbItems = [
      { label: 'Marketplace' },
      { label: this.type === 'ads' ? 'Toutes les Annonces' : 'Tous les Deals', active: true }
    ];
  }

}
