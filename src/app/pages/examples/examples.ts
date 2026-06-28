import { Component } from '@angular/core';

import { ProjectCard, ProjectCardData } from '../../components/project-card/project-card';

@Component({
  selector: 'app-examples-page',
  imports: [ProjectCard],
  templateUrl: './examples.html',
  styleUrl: './examples.scss'
})
export class ExamplesPage {
  protected readonly projects: ProjectCardData[] = [
    {
      name: 'Restaurant website',
      slug: 'restaurant-website',
      description: 'A polished restaurant concept with menu highlights, booking prompts and mobile-first browsing.',
      imageLabel: 'Placeholder preview for a restaurant website',
      category: 'Restaurant'
    },
    {
      name: 'Guesthouse website',
      slug: 'guesthouse-website',
      description: 'A welcoming accommodation layout with rooms, local highlights and clear enquiry paths.',
      imageLabel: 'Placeholder preview for a guesthouse website',
      category: 'Guesthouse'
    },
    {
      name: 'Professional services website',
      slug: 'professional-services-website',
      description: 'A confident services website for consultants, specialists and local professional firms.',
      imageLabel: 'Placeholder preview for a professional services website',
      category: 'Services'
    }
  ];
}
