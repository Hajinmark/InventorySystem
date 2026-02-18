import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CustomerService } from './customer.service';
import { Observable, switchMap } from 'rxjs';
import { ProductService } from './product.service';
import { API_CONFIG } from '../config/api.config';
import { CartItem, Order } from '../models/order';
import { IProducts } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class OrderService implements OnInit{

  private baseUrl = API_CONFIG.baseUrl;
  products : IProducts[] = [];

  constructor(private http : HttpClient, private customerService : CustomerService, private productService : ProductService) { }

  ngOnInit(): void {
    this.onDisplayCustomers();
  }

  onDisplayCustomers() : Observable<any[]>
  {
    return this.customerService.allCustomer();
  }

  onDisplayProducts() : Observable<any[]>
  {
   return this.productService.fetchProducts(); 
  }

  onAddOrder(customerID : number, shipAddress : any) : Observable<any>
  {
    const cart : CartItem[] = JSON.parse(localStorage.getItem('Orders') || '[]');

    return this.productService.fetchProducts().pipe(
      switchMap((products: IProducts[]) => {
        const request: Order = {
          customerID,
          shipAddress,
          orderDetails: cart.map(item => {
            //const product = products.find(p => p.id === item.productName);
            return {
              productID: item.productName,
              quantity: item.quantity
            };
          })
        };

        // Send order to API
        return this.http.post(this.baseUrl + '/Order/CreateOrder', request);
      })
    );
  }
}
