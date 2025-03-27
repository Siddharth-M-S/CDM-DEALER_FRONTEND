import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MyordersService {

  constructor(private http:HttpClient) { }
  private apiUrl = 'http://localhost:8082/api/admin/orders'



  placeOrder(dealerId:any,orderId:any)
  {


     const params = new HttpParams()
          .set('dealerId',dealerId)
        
          .set('orderId', orderId.toString());
    return this.http.post(`${this.apiUrl}/placeOrder`,params);
  }
  getOrders(id:any)
  {
    return this.http.get(`${this.apiUrl}/byDealer/${id}`)
  }
  printOrder(orderId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${orderId}/download`, { responseType: 'blob' });
  }
}
