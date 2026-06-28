import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ServiceCard, ServiceCardData } from '../../components/service-card/service-card';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ServiceCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomePage {
  protected readonly services: ServiceCardData[] = [
    {
      title: 'Business websites',
      description: 'Professional, responsive sites that clearly present your business and help customers take the next step.'
    },
    {
      title: 'Portfolio websites',
      description: 'Clean personal and creative portfolios designed to showcase work, services and experience.'
    },
    {
      title: 'Landing pages',
      description: 'Focused pages for offers, campaigns and launches with clear messaging and calls to action.'
    },
    {
      title: 'Custom web applications',
      description: 'Purpose-built Angular applications for workflows, dashboards and interactive customer experiences.'
    },
    {
      title: 'Website maintenance',
      description: 'Ongoing updates, improvements and support to keep your website current and dependable.'
    }
  ];
}
