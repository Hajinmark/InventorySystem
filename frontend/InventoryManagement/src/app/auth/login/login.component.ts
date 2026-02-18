import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{


  LoginForm ! : FormGroup;
  username ? : string;
  token! : string;
  message ? : string;

  service = inject(AuthService);
  fb = inject(FormBuilder);
  router = inject(Router)

  ngOnInit(): void {
    this.LoginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  onUserLogin()
  {
    const username = this.LoginForm.get('username')?.value;
    const password = this.LoginForm.get('password')?.value;

    if(this.LoginForm.valid)
    {
      this.service.userLogin(username, password).subscribe({
        next : (response) =>
        {
          this.username = response.username;

          localStorage.setItem('username',response.username);
          localStorage.setItem('token',response.token);
          this.router.navigate(['/dashboard']);
        },
        error : (err) =>
        {
          if(err.error)
            this.message = err.error;
        }
      });
    }
    else
      this.LoginForm.markAllAsTouched();

  }

  isLoggedIn()
  {
    localStorage.getItem('token');
  }
}
