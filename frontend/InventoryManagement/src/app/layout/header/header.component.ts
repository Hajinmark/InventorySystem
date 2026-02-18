import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{

  username ! : string;
  isLoggedIn ? : boolean;
  isDropdownOpen = false;

  router = inject(Router);

  ngOnInit(): void {
    this.username = localStorage.getItem('username') ?? "";
    this.checkUserLogin();
  }

  goToUserProfile()
  {
    //this.router.navigate(['/userprofile',this.username]);
    console.log('click');
    this.router.navigate(['/userprofile', this.username]);
  }

  toggleDropdown()
  {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  checkUserLogin()
  {
    if(this.username)
      this.isLoggedIn = true;

    else
      this.isLoggedIn = false;
  }

  onLogOut()
  {
    
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }
}
