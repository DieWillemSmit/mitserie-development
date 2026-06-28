import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  protected readonly navItems = [
    { label: 'Home', path: '/' },
    { label: 'Examples', path: '/examples' },
    { label: 'Services', path: '/', fragment: 'services' },
    { label: 'Contact', path: '/contact' }
  ];
}
