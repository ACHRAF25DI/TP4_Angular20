import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="accueil">
      <h1>🏠 Bienvenue sur CatalogueApp !</h1>
      <p class="subtitle">Navigation Angular — Séance 4 | Routage &amp; Navigation</p>
      <div class="cards">
        <div class="card">
          <span>📦</span>
          <h3>Catalogue</h3>
          <p>Explorez nos produits</p>
          <a routerLink="/produits" class="btn">Voir les produits</a>
        </div>
        <div class="card">
          <span>✉️</span>
          <h3>Contact</h3>
          <p>Envoyez-nous un message</p>
          <a routerLink="/contact" class="btn">Nous contacter</a>
        </div>
        <div class="card">
          <span>⚙️</span>
          <h3>Administration</h3>
          <p>Accès sécurisé par Guard</p>
          <a routerLink="/admin" class="btn">Espace Admin</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .accueil { text-align: center; padding: 40px 0; }
    h1 { font-size: 2.2rem; color: #1A1A2E; margin-bottom: 8px; }
    .subtitle { color: #888; margin-bottom: 48px; font-size: 1.1rem; }
    .cards { display: flex; gap: 24px; justify-content: center; flex-wrap: wrap; }
    .card { background: white; border-radius: 12px; padding: 32px 24px; width: 220px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .card span { font-size: 2.5rem; }
    .card h3 { margin: 0; color: #1A1A2E; }
    .card p { color: #888; font-size: 0.9rem; margin: 0; }
    .btn { margin-top: 12px; background: #DD0031; color: white; padding: 8px 20px; border-radius: 6px; text-decoration: none; font-weight: bold; transition: opacity 0.2s; }
    .btn:hover { opacity: 0.85; }
  `]
})
export class AccueilComponent {}
