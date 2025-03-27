import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { LoginService } from '../services/login.service';
import { ViewcarService } from '../services/viewcar.service';
import { MyordersService } from '../services/myorders.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-my-cart',
  imports: [CommonModule, FormsModule,MatIconModule],
  standalone:true,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
paymentPopupVisible: any;
  carQuntity: any;
showPaymentPopup() {
throw new Error('Method not implemented.');
}
confirmPayment() {
throw new Error('Method not implemented.');
}
cancelPayment() {
throw new Error('Method not implemented.');
}
  dealerId:any
  cartItems: any[] = [];
  totalAmount: number = 0;
  orderConfirmed: boolean = false;
  orderID: string = '';
  expectedDeliveryDate: Date = new Date(new Date().setDate(new Date().getDate() + 5));
  orderDate: Date = new Date();
  canPlaceOrder: boolean = true;
  address: string = '';
  addressError: boolean = false;
  cartId:any
  paymentPopup:boolean=false;
  paymentSuccess:boolean=false;

  constructor(private router: Router,private cartService:CartService ,
    private loginservice:LoginService,
    private viewcarservice:ViewcarService,
    private carserivice:ViewcarService,
    private myorderService:MyordersService,
    private cartservice :CartService
  ) {}

  ngOnInit(): void {

  
       const userData = this.loginservice.getUserData();
       console.log("userData",userData)
       this.dealerId= userData?.id
        // console.log("ord",this.viewcarservice.getOrderId())
       this.getCartByDealer(this.dealerId);
      //  this.carts=[]
        this.orderID= this.viewcarservice.getOrderId();
       console.log(userData?.id);
    
  }
  
 
  
  carts :any[]=[]
  cartsss:any[]=[]

  getCartByDealer(id: string): void {
    this.cartService.getCartByDealer(id).subscribe({
      next: (response: any) => {
        console.log("Orders",response)
        this.cartsss = response;
        console.log("cartsss",response.id)
        this.cartId=response.id
        // If the response is an object with a property that holds the array, access it
        this.carts = response.items || response; // Modify this based on the actual response structure
        console.log("carts", this.carts);
        this.calculateTotal()
  
        if (this.carts.length > 0) {
          // console.log("Items in First Cart:", this.carts[0].items.length);
        }
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
  



flag =0;






  placeOrder(): void {
    // this.orderID = this.cartService.generateOrderID(); 
    this.orderConfirmed = true;

    // this.carts=[]
 
  
 
    
  }

  closeConfirmation(): void {
    this.orderConfirmed = false;
    this.cartItems = [];  
    this.totalAmount = 0;
    // this.cartService.clearCart(); 
  }

  goBackToCart(): void {
    this.orderConfirmed = false; 
  }

popOpen()
{
  this.paymentPopup=true;
  // this.confirmOrder();
}
  confirmOrder(): void {
    if (!this.address.trim()) 
      {  
      this.addressError = true;
      return;
    }
    this.addressError = false;
    const orderDetails = {
      orderID: this.orderID,
      orderDate: this.orderDate,
      expectedDeliveryDate: this.expectedDeliveryDate,
      cars: this.cartItems,
      totalAmount: this.totalAmount,
      address: this.address
    };


    // this.cartService.placeOrder(orderDetails);
    this.orderConfirmed = false;
    this.orderConfirmed = false;
    this.cartItems = [];
    this.totalAmount = 0; 
    // this.cartService.clearCart(); 
  console.log("cartid",this.cartId);
  console.log("dealerid",this.loginservice.getUserData()?.id)
 console.log(  "hiiii i am place ordr ",  this.cartservice.placeOrders(this.loginservice.getUserData()?.id,this.cartId,this.address)
);
    this.cartservice.placeOrders(this.loginservice.getUserData()?.id,this.cartId,this.address).subscribe({
      next:(response)=>{
        console.log(response)
      },
      error:(error)=>{
        console.log(error)
      }
    })
    


    // this.router.navigate(['/navigation/myorders']);
  }

  payNow(): void {
    this.paymentPopup = false;
    this.paymentSuccess = true;
    this.confirmOrder();
 
    setTimeout(() => {
      this.cartItems = [];
      this.totalAmount = 0;
      // this.cartService.clearCart();
     
    }, 1500);

   
  }
// close()
// {
//   console.log("work agala ")
//   // this.paymentPopup=false;
//   this.paymentSuccess=false;
//   this.router.navigate(['/navigation/viewcar']);

// }
  calculateTotal(): void {
    this.totalAmount = 0;
    this.carts.forEach(car => {
      const carTotalPrice = car.quantity * car.car.price;  
      this.carQuntity= car.quantity;

      this.totalAmount += carTotalPrice;  
    });
    console.log(this.totalAmount);  
  }
  removeItem(id:any)
  {
    console.log("item id",id)
      this.cartservice.removeCartItem(this.loginservice.getUserData()?.id,id).subscribe({
        next:(response)=>{
          console.log("deleted the item");
          console.log(response)
          
          this.getCartByDealer(this.dealerId);
         
        },
        error:(error)=>{
          console.log(error)
        }
      })
  }
  updateAvail(quantity:any,carId:any)
  {
        this.cartservice.updateAvail(quantity,carId).subscribe({
          next:(response)=>{
            console.log("update Avail",response);
          },
          error:(error)=>{
            console.log(error);
          }
        })
  }
  removeCar(index: number): void {
    this.cartItems.splice(index, 1);
    this.calculateTotal();
    this.cartService.updateCart(this.cartItems);
  }
    
  }

  