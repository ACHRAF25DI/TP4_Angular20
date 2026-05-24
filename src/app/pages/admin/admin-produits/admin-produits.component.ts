import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../../produit.service';

@Component({
  selector: 'app-admin-produits',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div>
      <h2>📦 Gestion des Produits</h2>
      <table class="table-produits">
        <thead>
          <tr>
            <th>#</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th>
          </tr>
        </thead>
        <tbody>
          @for (p of produits; track p.id) {
            <tr>
              <td>{{ p.id }}</td>
              <td>{{ p.nom }}</td>
              <td>{{ p.categorie }}</td>
              <td>{{ p.prix | currency:'MAD':'code':'1.0-0' }}</td>
              <td><span [class]="p.enStock ? 'badge-stock' : 'badge-rupture'">{{ p.enStock ? '✅ En stock' : '❌ Rupture' }}</span></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h2 { color: #1A1A2E; margin-bottom: 24px; }
    .table-produits { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    th { background: #1A1A2E; color: white; padding: 14px 16px; text-align: left; font-size: 0.85rem; }
    td { padding: 14px 16px; border-bottom: 1px solid #f0f0f0; color: #444; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #f8f9fa; }
    .badge-stock { background: #e8f5e9; color: #2e7d32; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; }
    .badge-rupture { background: #fce4ec; color: #c62828; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; }
  `]
})
export class AdminProduitsComponent implements OnInit {
  produits: Produit[] = [];
  constructor(private produitService: ProduitService) {}
  ngOnInit(): void { this.produits = this.produitService.getAll(); }
}
