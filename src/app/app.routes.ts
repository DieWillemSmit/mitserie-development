import { Routes } from '@angular/router';

import { ContactPage } from './pages/contact/contact';
import { ExamplesPage } from './pages/examples/examples';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Mitserie Development | Modern Websites' },
  { path: 'examples', component: ExamplesPage, title: 'Examples | Mitserie Development' },
  { path: 'contact', component: ContactPage, title: 'Contact | Mitserie Development' },
  { path: '**', redirectTo: '' }
];
