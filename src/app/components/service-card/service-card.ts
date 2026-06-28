import { Component, input } from '@angular/core';

export interface ServiceCardData {
  title: string;
  description: string;
}

@Component({
  selector: 'app-service-card',
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss'
})
export class ServiceCard {
  readonly service = input.required<ServiceCardData>();
}
