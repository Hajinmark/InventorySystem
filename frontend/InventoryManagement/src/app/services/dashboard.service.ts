import { Injectable } from '@angular/core';
import { IInventoryStatistics, IRecentOrders, ITopCustomers, ITopOrders } from '../models/dashboard';
import { API_CONFIG } from '../config/api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) { }

  inventoryStats() : Observable<IInventoryStatistics[]>
  {
    var apiUrl = this.baseUrl + '/InventorySummary/InventoryStatistics';
    return this.http.get<IInventoryStatistics[]>(apiUrl);
  }

  recentOrders () : Observable<IRecentOrders[]>
  {
    var apiUrl = this.baseUrl + '/InventorySummary/RecentOrders';
    return this.http.get<IRecentOrders[]>(apiUrl);
  }
  
  topCustomer () : Observable<ITopCustomers[]>
  {
    var apiUrl = this.baseUrl + '/InventorySummary/TopCustomers';
    return this.http.get<ITopCustomers[]>(apiUrl);
  }

  topOrders () : Observable<ITopOrders[]>
  {
    var apiUrl = this.baseUrl + '/InventorySummary/TopOrders';
    return this.http.get<ITopOrders[]>(apiUrl);
  }
}
