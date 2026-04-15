import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-winners',
  template: `
    <app-breadcrumbs title="Gagnants des Commandes" [breadcrumbItems]="breadCrumbItems"></app-breadcrumbs>
    <div class="row">
        <div class="col-lg-12">
            <div class="card glass-card border-0 shadow-sm overflow-hidden">
                <div class="card-body p-0">
                    <div class="bg-primary p-4 text-center text-white">
                        <i class="ri-trophy-line display-4 opacity-50"></i>
                        <h4 class="text-white mt-3">Tableau des Gagnants</h4>
                        <p class="text-white-50 mb-0">Félicitations aux gagnants de nos dernières campagnes commerciales !</p>
                    </div>
                    <div class="p-4">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead>
                                    <tr class="text-muted">
                                        <th>Gagnant</th>
                                        <th>Commande</th>
                                        <th>Date de Gain</th>
                                        <th>Prix / Récompense</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let w of winners">
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <div class="flex-shrink-0 avatar-xs">
                                                    <div class="avatar-title rounded-circle bg-success-subtle text-success">
                                                        {{w.name.charAt(0)}}
                                                    </div>
                                                </div>
                                                <div class="flex-grow-1 ms-2 fw-medium">{{w.name}}</div>
                                            </div>
                                        </td>
                                        <td>{{w.orderId}}</td>
                                        <td>{{w.date}}</td>
                                        <td><span class="badge bg-warning text-dark">{{w.prize}}</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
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
export class WinnersComponent implements OnInit {
  breadCrumbItems = [{ label: 'Ecommerce' }, { label: 'Gagnants', active: true }];
  winners = [
    { name: 'Sami Ben Ali', orderId: '#BD-5582', date: '10 Avril 2024', prize: 'Bon d\'achat 100 DT' },
    { name: 'Ines Mansour', orderId: '#BD-9941', date: '08 Avril 2024', prize: 'iPhone 15 Pro' }
  ];
  ngOnInit(): void {}
}
