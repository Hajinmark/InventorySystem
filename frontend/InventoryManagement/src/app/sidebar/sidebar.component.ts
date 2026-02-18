import { Component, OnInit } from '@angular/core';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';


@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, NgIf],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {

  titleHeader ? : string;
  isOrderOpen : boolean = false;

  constructor(private route : ActivatedRoute) {
  
   }

  ngOnInit(): void {
   
  }

  toggleOrder()
  {
    this.isOrderOpen = !this.isOrderOpen;
  }

}
