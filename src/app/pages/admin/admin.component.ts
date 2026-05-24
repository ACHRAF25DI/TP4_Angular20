import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">
      <aside class="admin-sidebar">
        <h2>⚙️ Administration</h2>
        <nav>
          <a routerLink="/admin" routerLinkActive="actif" [routerLinkActiveOptions]="{exact: true}">📊 Dashboard</a>
          <a routerLink="/admin/users" routerLinkActive="actif">👥 Utilisateurs</a>
          <a routerLink="/admin/produits" routerLinkActive="actif">📦 Produits</a>
        </nav>
        <div class="user-info">👤 {{ authService.getUtilisateur() }}</div>
      </aside>
      <main class="admin-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-layout { display: flex; min-height: 70vh; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.1); }
    .admin-sidebar { background: #1A1A2E; width: 220px; padding: 24px 0; display: flex; flex-direction: column; }
    .admin-sidebar h2 { color: white; padding: 0 20px 20px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 1rem; margin: 0; }
    .admin-sidebar nav { display: flex; flex-direction: column; padding: 16px 0; flex: 1; }
    .admin-sidebar a { color: #B0BEC5; text-decoration: none; padding: 12px 20px; transition: all 0.2s; font-size: 0.95rem; }
    .admin-sidebar a:hover { background: rgba(255,255,255,0.05); color: white; }
    .admin-sidebar a.actif { background: #DD0031; color: white; font-weight: bold; }
    .user-info { padding: 16px 20px; border-top: 1px solid rgba(255,255,255,0.1); color: #888; font-size: 0.85rem; }
    .admin-content { flex: 1; background: #f8f9fa; padding: 32px; }
  `]
})
export class AdminComponent {
  constructor(public authService: AuthService) {}
}
