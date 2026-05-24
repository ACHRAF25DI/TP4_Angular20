import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  nom = '';
  email = '';
  message = '';
  erreur = '';

  constructor(private router: Router) {}

  envoyer(): void {
    if (!this.nom || !this.email || !this.message) {
      this.erreur = 'Veuillez remplir tous les champs.';
      return;
    }
    console.log('Message envoyé :', { nom: this.nom, email: this.email });
    this.router.navigate(['/accueil']);
  }
}
