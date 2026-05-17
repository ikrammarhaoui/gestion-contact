/*import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol';
import { HighlightDirective } from '../highlight';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';
@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, SurvolDirective, HighlightDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',

})
export class ListeContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  today: Date = new Date();   

  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  ngOnInit(): void {
    this.contacts = [
      { nom: 'Ahmed Benali', email: 'ahmed@ma',   actif: true,  score: 16, role: 'admin' },
      { nom: 'Sara Alami',   email: 'sara@ma',    actif: false, score: 8,  role: 'user'  },
      { nom: 'Omar Tazi',    email: 'omar@ma',    actif: true,  score: 18, role: 'admin' },
      { nom: 'Laila Rami',   email: 'laila@ma',   actif: true,  score: 11, role: 'guest' },
      { nom: 'Youssef El',   email: 'youssef@ma', actif: false, score: 6,  role: 'user'  },
    ];
  }
}*/
// liste-contacts.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol';
import { HighlightDirective } from '../highlight';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';
import { ContactService } from '../../contact.service';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, SurvolDirective, HighlightDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  today: Date = new Date();

  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.contacts = this.contactService.getAll();
  }

  supprimer(email: string): void {
    this.contactService.supprimer(email);
    this.contacts = this.contactService.getAll();
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
  }
}