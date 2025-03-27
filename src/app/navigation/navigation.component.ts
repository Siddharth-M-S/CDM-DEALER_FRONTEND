import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../services/login.service';
import { ViewcarService } from '../services/viewcar.service';
import { NavigationService } from '../services/navigation.service';
import { MatIcon, MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule,MatIconModule],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css'
})
export class NavigationComponent {
  showProfile: boolean = false;

  user = {
    name: 'sui',
    // name:this.loginservice.getUserData()?.username,
    email: 'john.doe@example.com',
    phone: '9876543216',
    dealerId: 'Did1'
  };
  userData:any
  DealerName:any
  DealerId:any
  email:any
  phoneno:any

  constructor(private router: Router,
    private loginservice:LoginService,
    private viewcarservice:ViewcarService,
    private navigationService:NavigationService
  ) {}

  logout() {
    sessionStorage.clear();
    this.loginservice.clearUserData();
    localStorage.removeItem("angular");
    this.router.navigate(['/login']);

  }
  getDealerById()
  {
    return this.navigationService.getDealerById(this.loginservice.getUserData()?.id).subscribe({
      next:(response)=>{
    this.email=response.email;
    this.phoneno=response.phoneNumber;
        console.log(response);
      },
      error:(error)=>{
        console.log(error)
      }
    });
  }

  toggleProfile() {
  this.userData = this.loginservice.getUserData();
    this.showProfile = !this.showProfile;



this.getDealerById();
    this.DealerName = this.loginservice.getUserData()?.username

this.DealerId = this.loginservice.getUserData()?.id

    console.log(this.loginservice.getUserData()?.username);
    
  }
}

