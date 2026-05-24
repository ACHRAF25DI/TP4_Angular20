import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <div>
      <h2>👥 Gestion des Utilisateurs</h2>
      <table class="table-users">
        <thead>
          <tr>
            <th>#</th><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th>
          </tr>
        </thead>
        <tbody>
          @for (u of users; track u.id) {
            <tr>
              <td>{{ u.id }}</td>
              <td>{{ u.nom }}</td>
              <td>{{ u.email }}</td>
              <td><span class="badge-role">{{ u.role }}</span></td>
              <td><span [class]="u.actif ? 'badge-actif' : 'badge-inactif'">{{ u.actif ? 'Actif' : 'Inactif' }}</span></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h2 { color: #1A1A2E; margin-bottom: 24px; }
    .table-users { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    th { background: #1A1A2E; color: white; padding: 14px 16px; text-align: left; font-size: 0.85rem; }
    td { padding: 14px 16px; border-bottom: 1px solid #f0f0f0; color: #444; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #f8f9fa; }
    .badge-role { background: #e3f2fd; color: #1565c0; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; }
    .badge-actif { background: #e8f5e9; color: #2e7d32; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; }
    .badge-inactif { background: #f5f5f5; color: #888; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; }
  `]
})
export class AdminUsersComponent {
  users = [
    { id: 1, nom: 'Admin Principal', email: 'admin@app.com', role: 'Admin', actif: true },
    { id: 2, nom: 'Sana Chakri', email: 'sana@fstm.ma', role: 'Moderateur', actif: true },
    { id: 3, nom: 'Etudiant Test', email: 'etudiant@ilisi.ma', role: 'Utilisateur', actif: false },
  ];
}
