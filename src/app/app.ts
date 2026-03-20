import { Component, signal, inject } from '@angular/core';
import { PropertyService } from './services/property-service';
import { Property } from './interfaces/property';
import { CardComponent } from './components/card-component/card-component';
import { Stays } from './interfaces/stays';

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
  activeFilter = signal<Stays>('All Stays')

  constructor() {
    this.getPropertyList();
  }

  getPropertyList(): void {
    this.activeFilter.set('All Stays');
    this.propertyService.getPropertyList().subscribe({
      next: (data) => {
        this.propertyList.set(data);
      },
      error: (err) => {
        console.error(err);
      }
    })
  }

  getFilterByNorway() {
    this.activeFilter.set('Norway');
    this.propertyService.getPropertyList().subscribe({
      next: data => {
        const norway = data.filter(property => property.location === "Norway")

        this.propertyList.set(norway)
      },
      error: err => {
        console.error(err);
      }
    })
  }
  //  "Finland" | "Swenden" | "Switzerland"
  getFilterByFinland() {
    this.activeFilter.set('Finland');
    this.propertyService.getPropertyList().subscribe({
      next: data => {
        const Finland = data.filter(property => property.location === "Finland")

        this.propertyList.set(Finland)
      },
      error: err => {
        console.error(err);
      }
    })
  }

  getFilterBySwenden() {
    this.activeFilter.set('Swenden');
    this.propertyService.getPropertyList().subscribe({
      next: data => {
        const Swenden = data.filter(property => property.location === "Swenden")

        this.propertyList.set(Swenden)
      },
      error: err => {
        console.error(err);
      }
    })
  }

  getFilterBySwitzerland() {
    this.activeFilter.set('Switzerland');
    this.propertyService.getPropertyList().subscribe({
      next: data => {
        const Switzerland = data.filter(property => property.location === "Switzerland")

        this.propertyList.set(Switzerland)
      },
      error: err => {
        console.error(err);
      }
    })
  }
}
