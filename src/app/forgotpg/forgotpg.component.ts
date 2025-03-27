import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ForgotpgService } from '../services/forgotpg.service';
 
@Component({
  selector: 'app-forgotpg',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './forgotpg.component.html',
  styleUrl: './forgotpg.component.css'
})
export class ForgotpgComponent implements OnInit {
  forgotpg!: FormGroup;
  error: string = '';
 
  constructor(private fb: FormBuilder, private router: Router,private forgotpgservice:ForgotpgService) {}
 
  ngOnInit(): void {
    this.forgotpg = this.fb.group({
      userId: ['', Validators.required],
      useremail: ['', [Validators.required, Validators.email]]
    });
  }
 
  navigateToLogin(): void {
    this.forgotpg.markAllAsTouched();
 
    if (this.forgotpg.invalid) {
      this.error = 'Please fill in all fields correctly.';
      return;
    }



    this.router.navigate(['/login']);
  }


 
  onSubmit(): void {
    this.forgotpg.markAllAsTouched();
 
    if (this.forgotpg.invalid) {
      return;
    }
 
    const resetDetails = {
      dealerId: this.forgotpg.get('userId')?.value,
      dealerEmail: this.forgotpg.get('useremail')?.value,
    };
    this.forgotpgservice.forgotpg(resetDetails).subscribe({
      next:(response)=>{
        if(response==='Correct credetntials')
        {
          this.navigateToLogin();
        }
        console.log(response);
      },
      error:(error)=>{
        console.log(error);
        alert(error);
        // this.navigateToLogin();
      }
    })
   
    console.log('Reset Details:', resetDetails);
  }
}
 
 
 