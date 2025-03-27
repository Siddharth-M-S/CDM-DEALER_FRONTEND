import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { FormsModule } from '@angular/forms';
import { MyordersService } from '../services/myorders.service';
import { LoginService } from '../services/login.service';
import { ViewcarService } from '../services/viewcar.service';

@Component({
  selector: 'app-myorders',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './myorders.component.html',
  styleUrl: './myorders.component.css'
})
export class MyordersComponent implements OnInit {
  orderHistory: any[] = [];
  loggedInUser: string | null = null;

  constructor(private cartService: CartService,
    private myorderService : MyordersService,
    private loginService:LoginService,
        private carserivice:ViewcarService
  ) {}

  ngOnInit(): void {
    this.loggedInUser = localStorage.getItem('loggedInUser');
    console.log("Current Logged-in User:", this.loggedInUser);
    this.getOrdersByDealerId();

    if (this.loggedInUser) {
      // const allOrders = this.cartService.getOrderHistory();
      // this.orderHistory = allOrders.filter(order => order.username === this.loggedInUser);
    }
   
    
  }

  downloadPdf(orderId: number): void {
    this.myorderService.printOrder(orderId).subscribe({
      next: (response: Blob) => {
        // Create a URL for the Blob response
        const url = window.URL.createObjectURL(response);
        
        // Create an anchor element to trigger the download
        const a = document.createElement('a');
        a.href = url;
        a.download = `order_${orderId}.pdf`; // Set the desired filename for download
        a.click(); // Trigger the download

        // Clean up the object URL
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error downloading PDF:', error);
      }
    });
  }


  ordersList:any=[]
  getOrdersByDealerId()
  {
    this.myorderService.getOrders(this.loginService.getUserData()?.id).subscribe({
      next:(response)=>{
        console.log(response);
        this.ordersList=response;
        console.log("orderLiat",this.ordersList)

      },
      error:(error)=>{
        console.log(error);
      }
    })
  }
}
