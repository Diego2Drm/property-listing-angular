import { Component, signal } from '@angular/core';
import { CardComponent } from './components/card-component/card-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('property-listing');
}
