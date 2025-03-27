import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  constructor(private http:HttpClient) { }

  private apiUrl='http://localhost:8082/api/admin/dealer';
  

  getDealerById(dealerId: any) {
    return this.http.get<any>(`${this.apiUrl}/view/${dealerId}`);
  }
}
