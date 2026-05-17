/*import { Component } from '@angular/core';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent, StatsContactsComponent],
  template: `
    <app-liste-contacts></app-liste-contacts> 
    <app-stats-contacts [contacts]="contacts"></app-stats-contacts>

  `
})
export class App {
  contacts = [
    { nom: 'Ahmed Benali', email: 'ahmed@ma',   actif: true,  score: 16, role: 'admin' as const },
    { nom: 'Sara Alami',   email: 'sara@ma',    actif: false, score: 8,  role: 'user'  as const },
    { nom: 'Omar Tazi',    email: 'omar@ma',    actif: true,  score: 18, role: 'admin' as const },
    { nom: 'Laila Rami',   email: 'laila@ma',   actif: true,  score: 11, role: 'guest' as const },
    { nom: 'Youssef El',   email: 'youssef@ma', actif: false, score: 6,  role: 'user'  as const },
  ];
}*/
// app.component.ts
import { Component, OnInit } from '@angular/core';
import { ContactService } from '../contact.service';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent, StatsContactsComponent],
  template: `
    <h1>📈 Gestionnaire de Contacts Angular 20</h1>
    <app-stats-contacts></app-stats-contacts>
  
    <app-liste-contacts></app-liste-contacts>
  `
})
export class App implements OnInit {
  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    console.log('App initialisée. Contacts :', this.contactService.getAll().length);
  }


}