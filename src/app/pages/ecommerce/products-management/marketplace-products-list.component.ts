import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-marketplace-products-list',
  template: `
    <app-breadcrumbs title="Mes Produits" [breadcrumbItems]="breadCrumbItems"></app-breadcrumbs>
    <div class="row">
        <div class="col-lg-12">
            <div class="card glass-card border-0 shadow-sm">
                <div class="card-header border-0 bg-transparent d-flex justify-content-between">
                    <h5 class="card-title mb-0">Inventaire des Produits</h5>
                    <button class="btn btn-sm btn-primary">Stock Update</button>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Produit</th>
                                    <th>Prix</th>
                                    <th>Stock</th>
                                    <th>Catégorie</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr *ngFor="let item of products">
                                    <td>{{item.name}}</td>
                                    <td>{{item.price}}</td>
                                    <td><span class="badge" [ngClass]="item.stock < 5 ? 'bg-danger' : 'bg-success'">{{item.stock}} en stock</span></td>
                                    <td>{{item.category}}</td>
                                    <td><i class="ri-settings-4-fill text-muted"></i></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .glass-card {
        background: rgba(255, 255, 255, 0.7) !important;
        backdrop-filter: blur(10px) !important;
        border: 1px solid rgba(255, 255, 255, 0.3) !important;
    }
  `],
  standalone: false
})
export class MarketplaceProductsListComponent implements OnInit {
  breadCrumbItems = [{ label: 'Ecommerce' }, { label: 'Mes Produits', active: true }];
  products = [
    { name: 'Chaussures Sport', price: '120 DT', stock: 15, category: 'Mode' },
    { name: 'Montre Luxe', price: '450 DT', stock: 2, category: 'Accessoires' }
  ];
  ngOnInit(): void {}
}
