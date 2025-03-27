import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { MatIconModule } from '@angular/material/icon';
import { ViewcarService } from '../services/viewcar.service';
import { LoginService } from '../services/login.service';
@Component({
  selector: 'app-viewcar',
  standalone: true,
  imports: [CommonModule, FormsModule,MatIconModule],
  templateUrl: './viewcar.component.html',
  styleUrl: './viewcar.component.css'
})
export class ViewcarComponent 
{


  lastAddedCar: any;
  showSuccessPopup: boolean = false;
  dealerId: any;
  orderId: any;

  constructor(private router: Router, private cartService: CartService,
    private carserivice:ViewcarService,
    private loginservice:LoginService
  ) {}






  carLists:any[]=[];


  ngOnInit():void{
    this.getAllCars();
    
    const userData = this.loginservice.getUserData();
    console.log(userData);
 if (userData) {
   this.dealerId = userData.id;
   console.log("jiu",userData,this.dealerId);

  }
  else{
    console.log("nonoe")
  }
}
  getAllCars() {
    this.carserivice.getAllCars().subscribe({
      next: (data: any[]) => {
        this.carLists = data;
        this.filteredCars = data; 
        console.log('Cars Loaded:', this.carLists);
      },
      error: (err) => {
        console.error('Error fetching cars:', err);
      }
    });
  }
  
  
  updateQuantity(car: any, quantity: number): void {
    car.quantity = quantity;
    if (quantity < 2) {
      car.showError = true;
      car.canplaceorder = false;  
    } else {
      car.showError = false;
      car.canplaceorder = true;  
    }
  }
  goToCart(): void {
    this.router.navigate(['/navigation/cart']);
  }
  

  addToCart(car: any): void {
    if (!car.canplaceorder) {
      return; 

    }
    
    this.carserivice.addCarToCart(this.dealerId, car.id, car.quantity).subscribe({
          next: (response) => {
            // this.flag
            console.log("addcartoid",this.dealerId)
            console.log(response,"res")
            alert("Cart added successfully")
            this.orderId = response.id;

            console.log("ordferid",this.orderId)
            this.carserivice.setOrderId(this.orderId);

            console.log('Car added to cart:', response);
             this.showSuccessPopup = true;  this.lastAddedCar = car;this.showSuccessPopup = true; 


             this.carserivice.updateAvail(car.quantity,car.id).subscribe({
              next:(response)=>{
                console.log("updateAVvail",response);
              
              },
              error:(error)=>{
                console.log(error);
              }
             })
          },
          error: (error) => {
            console.error('Error adding car to cart:', error);
          }
   
    
  });

  }
  

  closeSuccessPopup(): void {
    this.showSuccessPopup = false; 
  }

  confirmAddToCart(): void {
    // this.cartService.addCarToCart(this.lastAddedCar); 
    this.showSuccessPopup = false; 
    this.getAllCars()
  }

  searchText: string = '';
  filteredCars = [...this.carLists];

  filterCars(): void {

  
      this.filteredCars = this.carLists.filter(car =>
        car.name.toLowerCase().includes(this.searchText.toLowerCase()),
      );
      console.log(this.filteredCars)
    
  }
} 
