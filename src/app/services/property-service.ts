import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Property } from '../interfaces/property';

@Injectable({
  providedIn: 'root',
})
export class PropertyService {
  private apiUrl = "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/property-listing-data.json";

  constructor(private http: HttpClient) { };
  getPropertyList(): Observable<Property[]> {
    return this.http.get<Property[]>(this.apiUrl);
  }

}
