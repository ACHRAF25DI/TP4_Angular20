import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <div class="error-code">404</div>
      <h1>Page introuvable</h1>
      <p>L'URL demandée n'existe pas dans cette application.</p>
      <a routerLink="/accueil" class="btn-home">🏠 Retour à l'accueil</a>
    </div>
  `,
  styles: [`
    .not-found { text-align: center; padding: 80px 24px; }
    .error-code { font-size: 8rem; font-weight: bold; color: #DD0031; line-height: 1; opacity: 0.15; margin-bottom: -20px; }
    h1 { color: #1A1A2E; font-size: 2rem; margin-bottom: 12px; }
    p { color: #888; margin-bottom: 32px; }
    .btn-home { background: #DD0031; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; transition: opacity 0.2s; }
    .btn-home:hover { opacity: 0.85; }
  `]
})
export class PageIntrouvableComponent {}
