import { Injectable, OnInit } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProducts } from '../models/product';
import { IOrderList, IOrdersStatus, IUpdatOrderDetails } from '../models/manage-order';
import { IUpdateCategory } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class ManageOrderService implements OnInit{

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) 
  {

  }

  ngOnInit(): void {
    
  }

  orderList() : Observable<IOrderList[]>
  {
    var apiUrl = this.baseUrl + '/Order/OrderList';
    return this.http.get<IOrderList[]>(apiUrl);
  }

  countOrdersStatus() : Observable<IOrdersStatus[]>
  {
    var apiUrl = this.baseUrl + '/Order/CountOrderStatus';
    return this.http.get<IOrdersStatus[]>(apiUrl);
  }

  searchOrder(status ?: string, from? : Date, to? : Date, order? : string) : Observable<IOrderList[]>
  {
    let params = new HttpParams();

    if(status !== null) params = params.set('status', status ?? "");
    if(from !== null) params = params.set('from', from?.toString() ?? "");
    if(to !== null) params = params.set('to', to?.toString() ?? "");
    if(order !== null) params = params.set('searchOrder', order ?? "");

    var apiUrl = this.baseUrl + '/Order/FilterOrders?' + params;
    return this.http.get<IOrderList[]>(apiUrl);
  }

  updateOrderSDetails(data : IUpdatOrderDetails, orderID : number, productID : number) : Observable<IUpdatOrderDetails>
  {
    let params = new HttpParams();
    params = params.set('orderID', orderID);
    params = params.set('productID',productID)

    console.log('Data ',data);
    var apiUrl = `${this.baseUrl}/Order/UpdateOrder`;
    return this.http.put<IUpdatOrderDetails>(apiUrl,data,{params});

  }
}
