import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})

export class CartService {
  updateCart(cartItems: any[]) {
    throw new Error('Method not implemented.');
  }
  private cartItems: any[] = []; 
  private orderCounter: number = 0;
  private  apiUrl =  'http://localhost:8082/api/admin/orders'

  private  cartUrl =  'http://localhost:8082/api/dealer/carts'
  private  carUrl =  'http://localhost:8082/api/admin/cars'

  constructor(private http:HttpClient) {
   
    // this.loadCartForUser();
    // this.loadOrderHistory(); 
  }

  generateOrderID(): string {
    this.orderCounter++; 
    return `Oid${this.orderCounter}`;
  }


  getCartItemss()
  {
    return this.http.get<any[]>(`${this.apiUrl}/getAllOrders`)
  }

  getCartByDealer(id: any)
  {



    //orderid
    console.log("dealerid            ",id)
    return this.http.get(`${this.cartUrl}/byDealer/${id}`)
  }


  getCartByDealerId(dealerId:any)
  {
    return this.http.get(`${this.apiUrl}`)
  }
getCartByorderId(id:any)
{

  return this.http.get(`${this.apiUrl}/${id}`)


}

placeOrders(dealerId:any, cartId:any,address:any)
{

  const params = new HttpParams()
  .set('dealerId',dealerId)

  .set('cartId', cartId)
  .set('address',address);
  
  
  console.log(params);
          this.addAddress(address)
          return this.http.post(`${this.apiUrl}/placeOrder`,params)
}

removeCartItem(dealerId: any, cartItemId: any) {
  const params = new HttpParams()
    .set('dealerId', dealerId)
    .set('cartItemId', cartItemId);
  return this.http.delete(`${this.cartUrl}/removeCartItem`, { params });

}

updateAvail(quantity:any,carId:any)
{

 console.log("updatea avai l i n angaulr",quantity,carId)
return this.http.put(`${this.carUrl}/updateAvailByCarIdAfterDelete/${quantity}/${carId}`,null);
}


addAddress(adderess:any)    
{
  return this.http.post(`${this.apiUrl}/addAddress`,adderess)

}
 


  getCartItems() {
    return this.cartItems;
  }

//   addCarToCart(car: any): void {
//     const loggedInUser = localStorage.getItem('loggedInUser');
//     if (!loggedInUser) {
//       console.error("No user logged in");
//       return;
//     }
//     let userCart = this.getUserCart(loggedInUser);
    
//     const existingCar = userCart.find(c => c.model === car.model);
//     if (existingCar) {
//       existingCar.quantity += car.quantity;
//     } else {
//       userCart.push(car);
//     }
//     this.cartItems = userCart;
//     this.saveCartForUser(loggedInUser, userCart);
//   }


//   // clearCart(): void {
//   //   const loggedInUser = localStorage.getItem('loggedInUser');
//   //   if (loggedInUser) {
//   //     localStorage.removeItem(`cart_${loggedInUser}`);
//   //   }
//   //   this.cartItems = [];
//   // }

//   getTotalAmount(): number {
//     return this.cartItems.reduce((total, car) => total + car.quantity * car.price, 0);
//   }

//   placeOrder(orderDetails: any) {
//     const loggedInUser = localStorage.getItem('loggedInUser');
//     if (!loggedInUser) {
//       console.error("No user logged in");
//       return;
//     }

//     let orderHistory = this.getOrderHistory(); 
//     orderDetails.username = loggedInUser; 
//     orderHistory.unshift(orderDetails); 
//     localStorage.setItem('orderHistory', JSON.stringify(orderHistory)); 
//     this.clearCart();  
//   }
  
//   getOrderHistory(): any[] {
//     const storedOrders = localStorage.getItem('orderHistory');
//     return storedOrders ? JSON.parse(storedOrders) : [];
//   }

//   private loadOrderHistory(): void {
//     const storedOrders = localStorage.getItem('orderHistory');
//     if (storedOrders) {
//       this.orderCounter = JSON.parse(storedOrders).length;
//     }
//   }
//   private saveCartForUser(username: string, cart: any[]): void {
//     localStorage.setItem(`cart_${username}`, JSON.stringify(cart));
//   }

//   private getUserCart(username: string): any[] {
//     const storedCart = localStorage.getItem(`cart_${username}`);
//     return storedCart ? JSON.parse(storedCart) : [];
//   }

//   private loadCartForUser(): void {
//     const loggedInUser = localStorage.getItem('loggedInUser');
//     if (loggedInUser) {
//       this.cartItems = this.getUserCart(loggedInUser);
//     }
//   }
}