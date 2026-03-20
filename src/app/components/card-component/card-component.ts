import { Component, input } from '@angular/core';
import { Property } from '../../interfaces/property';

@Component({
  selector: 'app-card-component',
  imports: [],
  templateUrl: './card-component.html',
  styleUrl: './card-component.scss',
})
export class CardComponent {
  property = input<Property>();
}
