import { Routes } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { CategoryComponent } from './category/category.component';
import { SupplierComponent } from './supplier/supplier.component';
import { ProductComponent } from './product/product.component';
import { CustomerComponent } from './customer/customer.component';
import { OrderComponent } from './order/order.component';
import { ManageOrderComponent } from './manage-order/manage-order.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { UserProfileComponent } from './layout/user-profile/user-profile.component';
import { authGuard } from './guards/auth.guard';
import { UserRegistrationComponent } from './user-registration/user-registration.component';

export const routes: Routes = [
    {path: '', component: LoginComponent},
    {path: 'login', component:LoginComponent},
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {   
                path: 'category', 
                loadComponent: ()=> import('./category/category.component').then(x => x.CategoryComponent),
                canActivate: [authGuard]
            },
            {
                path: 'supplier', 
                loadComponent: ()=> import('./supplier/supplier.component').then(x => x.SupplierComponent),
                canActivate: [authGuard]
            },
            {
                path: 'product', 
                loadComponent: ()=> import('./product/product.component').then(x => x.ProductComponent),
                canActivate: [authGuard]
            },
            {
                path: 'customer', 
                loadComponent: ()=> import('./customer/customer.component').then(x => x.CustomerComponent),
                canActivate: [authGuard]
            },
            {
                path: 'order', 
                loadComponent: ()=> import('./order/order.component').then(x => x.OrderComponent),
                canActivate: [authGuard]
            },
            {
                path: 'manage-order', 
                 loadComponent: ()=> import('./manage-order/manage-order.component').then(x => x.ManageOrderComponent),
                canActivate: [authGuard]
            },
            {
                path: 'dashboard',
                loadComponent: ()=> import('./dashboard/dashboard.component').then(x => x.DashboardComponent),
                canActivate: [authGuard]
            },
            {
                path: 'userprofile/:username', 
                loadComponent: ()=> import('./layout/user-profile/user-profile.component').then(x => x.UserProfileComponent),
                canActivate: [authGuard]
            },
            {
                path: 'UserRegistration',
                 loadComponent: ()=> import('./user-registration/user-registration.component').then(x => x.UserRegistrationComponent),
                canActivate: [authGuard]
            }
        ]
    },
   
    { path: '**', redirectTo: 'login' }
    
];
