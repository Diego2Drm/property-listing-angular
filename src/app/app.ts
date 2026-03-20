import { Component, signal, inject } from '@angular/core';
import { PropertyService } from './services/property-service';
import { Property } from './interfaces/property';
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
  private propertyService = inject(PropertyService);
  propertyList = signal<Property[]>([]);
  isLoading = signal<boolean>(true);

  constructor() {
    this.getPropertyList();
  }

  getPropertyList(): void {
    this.propertyService.getPropertyList().subscribe({
      next: (data) => {
        this.propertyList.set(data);
      },
      error: (err) => {
        console.error(err);
      }
    })
  }
}
