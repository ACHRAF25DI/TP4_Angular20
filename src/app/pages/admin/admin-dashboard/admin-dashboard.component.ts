import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="dashboard">
      <h2>📊 Tableau de bord</h2>
      <p class="welcome">Bienvenue, <strong>{{ authService.getUtilisateur() }}</strong> !</p>
      <div class="stats">
        <div class="stat-card">
          <span class="stat-icon">📦</span>
          <span class="stat-value">5</span>
          <span class="stat-label">Produits</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">👥</span>
          <span class="stat-value">3</span>
          <span class="stat-label">Utilisateurs</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">🛒</span>
          <span class="stat-value">12</span>
          <span class="stat-label">Commandes</span>
        </div>
      </div>
      <div class="actions">
        <a routerLink="/admin/produits" class="btn-action">📦 Gérer les produits</a>
        <a routerLink="/admin/users" class="btn-action">👥 Gérer les utilisateurs</a>
        <button (click)="seDeconnecter()" class="btn-logout">🔓 Se déconnecter</button>
      </div>
    </div>
  `,
  styles: [`
    h2 { color: #1A1A2E; margin-bottom: 4px; }
    .welcome { color: #666; margin-bottom: 32px; }
    .stats { display: flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap; }
    .stat-card { background: white; border-radius: 12px; padding: 24px; flex: 1; min-width: 120px; display: flex; flex-direction: column; align-items: center; gap: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .stat-icon { font-size: 2rem; }
    .stat-value { font-size: 2rem; font-weight: bold; color: #DD0031; }
    .stat-label { color: #888; font-size: 0.85rem; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; }
    .btn-action { background: #1A1A2E; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; transition: opacity 0.2s; }
    .btn-action:hover { opacity: 0.85; }
    .btn-logout { background: #DD0031; color: white; padding: 12px 24px; border-radius: 8px; border: none; font-weight: bold; cursor: pointer; font-size: 1rem; transition: opacity 0.2s; }
    .btn-logout:hover { opacity: 0.85; }
  `]
})
export class AdminDashboardComponent {
  constructor(public authService: AuthService, private router: Router) {}

  seDeconnecter(): void {
    this.authService.deconnecter();
    this.router.navigate(['/accueil']);
  }
}
