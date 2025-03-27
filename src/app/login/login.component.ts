import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; 
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;  
  error: any;

  constructor(private fb: FormBuilder, private router: Router,
    private loginservice:LoginService
  ) {} 

  navigateToForget():void{
    this.router.navigate(['/forgotpg']);
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userId:['',[Validators.required]],
      username: ['', [Validators.required]],  
      password: ['', [Validators.required, Validators.minLength(6)]]  
    });

  }

  navigateToHome(): void {
    this.router.navigate(['/navigation/home']);
  }

  navigateToForgetPassword(): void {
    this.router.navigate(['/forgotpass']);
  }



onSubmit(): void {
  const loginCredentials = {
    id: this.loginForm.get('userId')?.value,
    username: this.loginForm.get('username')?.value,
    password: this.loginForm.get('password')?.value,
  };


  this.loginForm.markAllAsTouched();

  if (this.loginForm.invalid) {
    console.log("Form is invalid");
    return;
  }

 


  this.loginservice.validate(loginCredentials).subscribe({
    next: (response) => {
      if (response === 'Login Successful') {
        this.loginservice.setUserData({ 
          id: loginCredentials.id, 
          username: loginCredentials.username 
          
        });
  
        setTimeout(() => {
          console.log('Stored User Data:', this.loginservice.getUserData());
        }, 100); 
  
        localStorage.setItem("angular","loggedIn");


        this.navigateToHome();
      } else {
        console.log('API Response Error: Invalid credentials');
        this.error = 'Invalid username or password. Please try again.';
      }
    },
    error: (error) => {
      console.error('Login failed:', error);
      this.error = 'Invalid username or password. Please try again.';
    }
  });
  
}

  
}
