import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signal, model } from '@angular/core';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
email = signal('');
Nom = model('');
}