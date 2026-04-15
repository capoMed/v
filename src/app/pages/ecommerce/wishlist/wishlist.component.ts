import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss'],
  standalone: false
})
export class WishlistComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  activeTab: string = 'ads';
  
  wishlistAds = [
    { title: 'Villa Vue sur Mer', price: '450,000 DT', image: 'https://img.freepik.com/free-photo/swimming-pool_74190-2104.jpg' },
    { title: 'Mercedes Classe G', price: '380,000 DT', image: 'https://img.freepik.com/free-photo/luxury-car-driving-through-mountain-pass_23-2150385906.jpg' }
  ];

  wishlistDeals = [
    { title: 'Promo iPhone 15', discount: '20%', price: '2800 DT', image: 'https://img.freepik.com/free-photo/smartphone-with-blank-screen_23-2148188124.jpg' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Ecommerce' },
      { label: 'Ma Wishlist', active: true }
    ];
  }

  changeTab(tab: string) {
    this.activeTab = tab;
  }

}
