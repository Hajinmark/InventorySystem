import { Component } from '@angular/core';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LoginComponent } from './auth/login/login.component';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [SidebarComponent, LoginComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'InventoryManagement';
}
