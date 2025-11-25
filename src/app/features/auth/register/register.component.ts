import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  error:string = '';
  registerForm!: FormGroup
  constructor(private fb: FormBuilder, private auth: AuthService, private route: Router) {}
  ngOnInit(): void {
      this.registerForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      })
  }
  onRegister() {
    const {email, password} = this.registerForm.value;
    this.auth.register(email,password).subscribe({
      next: () => this.route.navigate(['/login']),
      error: (error) => this.error = 'Registration Failed: ' + (error.error.message || 'Unkown Error')
    })
  }
}
