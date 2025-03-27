import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FgPassService } from '../services/fg-pass.service';

@Component({
  selector: 'app-fg-pass',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './fg-pass.component.html',
  styleUrl: './fg-pass.component.css'
})
export class FgPassComponent implements OnInit {
  forgotPasswordForm!: FormGroup;
  error: string = ''; 

  constructor(private fb: FormBuilder, private router: Router,
    private resetservice:FgPassService
  ) {}

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      userId: ['', [Validators.required]],
      username: ['', [Validators.required]],
      oldPassword: ['', [Validators.required, Validators.minLength(6)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  navigateToLogin(): void {
    this.forgotPasswordForm.markAllAsTouched(); 

    if (this.forgotPasswordForm.invalid) {
      this.error = 'Please fill in all fields correctly.';
      return;
    }

    this.router.navigate(['/login']);
  }

  get passwordMatch(): boolean {
    return this.forgotPasswordForm.get('password')?.value === this.forgotPasswordForm.get('confirmPassword')?.value;
  }
formList:any[]=[];
  onSubmit(): void {
    this.forgotPasswordForm.markAllAsTouched();
  const resetDetails={
    dealerId:this.forgotPasswordForm.get('userId')?.value,
    oldPassword:this.forgotPasswordForm.get('oldPassword')?.value,
    newPassword:this.forgotPasswordForm.get('confirmPassword')?.value

  }
    if (this.forgotPasswordForm.valid) {
      if (this.passwordMatch) 
        {
          this.resetservice.resetPassword(resetDetails).subscribe({
            next:(response)=>{
              if(response==='Renamed Succesfully')
          this.navigateToLogin();

              console.log(response);
            },
            error:(error)=>{
              console.log("Update issue",error)
              this.error="Invalid old password or name or id .. please try again"
            }
          })
      } else {
        this.error = 'Passwords do not match';
      }
    }
  }
}
