import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-deals-list',
  template: `
    <app-breadcrumbs title="Mes Deals" [breadcrumbItems]="breadCrumbItems"></app-breadcrumbs>
    <div class="row">
        <div class="col-lg-12">
            <div class="card glass-card border-0 shadow-sm">
                <div class="card-header border-0 bg-transparent">
                    <h5 class="card-title mb-0">Mes Deals en cours</h5>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Deal</th>
                                    <th>Remise</th>
                                    <th>Status</th>
                                    <th>Période</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr *ngFor="let deal of deals">
                                    <td>{{deal.name}}</td>
                                    <td><span class="badge bg-danger">{{deal.discount}} OFF</span></td>
                                    <td><span class="badge" [ngClass]="deal.status === 'Actif' ? 'bg-success' : 'bg-warning'">{{deal.status}}</span></td>
                                    <td>{{deal.expiry}}</td>
                                    <td><button class="btn btn-sm btn-soft-info">Plus</button></td>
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
export class DealsListComponent implements OnInit {
  breadCrumbItems = [{ label: 'Ecommerce' }, { label: 'Mes Deals', active: true }];
  deals = [
    { name: 'Soldes d\'Hiver', discount: '50%', status: 'Actif', expiry: 'Dans 2 jours' },
    { name: 'Liquidation Stock', discount: '70%', status: 'Terminé', expiry: 'Hier' }
  ];
  ngOnInit(): void {}
}
