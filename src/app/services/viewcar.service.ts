import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ViewcarService {
  orderId: any;

  constructor(private http:HttpClient) { }

private apiUrl = 'http://localhost:8082/api/admin/cars'
// private cartUrl = 'http://localhost:8082/api/v1/orders'
private cartUrl = 'http://localhost:8082/api/dealer/carts'

private addCartUrl = ``
  getAllCars()
  {
   return  this.http.get<any[]>(`${this.apiUrl}/viewAllCars`);
  }
  addCarToCart(dealerId: number, carId: number, quantity: number): Observable<any> {
    console.log("service",dealerId)
    // Construct query parameters
    const params = new HttpParams()
      .set('dealerId',dealerId)
      .set('carId', carId.toString())
      .set('quantity', quantity.toString());

    return this.http.post(`${this.cartUrl}/addItem`, params);
  }


  updateAvail(quantity: any,id:any) {
    return this.http.put<any[]>(`${this.apiUrl}/updateAvailByCarId/${quantity}/${id}`,null);
  }
  
  
  setOrderId(orderId:any)
  {
    console.log("setorder",orderId)
    this.orderId = orderId;

   
  }
  getOrderId()
  {
    
    console.log("ordferID in serivee",this.orderId)
    return this.orderId;
  }

}
