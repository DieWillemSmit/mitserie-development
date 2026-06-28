import { RouterLink } from '@angular/router';
import { Component, input } from '@angular/core';

export interface ProjectCardData {
  name: string;
  slug: string;
  description: string;
  imageLabel: string;
  category: string;
}

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {
  readonly project = input.required<ProjectCardData>();
}
