import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAddCustomer, IAllCustomer, IUpdateCustomer } from '../models/customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) { }

  addCustomer (data : IAddCustomer) : Observable<IAddCustomer>
  {
    var apiUrl = this.baseUrl + '/Customer/CreateCustomer';
    return this.http.post<IAddCustomer>(apiUrl, data);
  }

  allCustomer () : Observable<IAllCustomer[]>
  {
    var apiUrl = this.baseUrl + '/Customer/GetAllCustomer';
    return this.http.get<IAllCustomer[]>(apiUrl);
  }

  deleteCustomer (customerCode : string)
  {
    var apiUrl = this.baseUrl + '/Customer/DeactivateCustomer?customerCode=';
    return this.http.put(apiUrl + customerCode, null);
  }

  updateCustomer (customerCode : string, data : IUpdateCustomer) : Observable<IUpdateCustomer>
  {
    var apiUrl = this.baseUrl + '/Customer/UpdateCustomer?customerCode=' + customerCode;
    return this.http.put<IUpdateCustomer>(apiUrl, data);
  }

  searchCustomer (customerCode? : string, firstName? : string, lastName? : string, email? : string) : Observable<IAllCustomer[]>
  {
    
    let params = new HttpParams();

    // Only append parameters that are NOT null or undefined
    if (customerCode !== undefined) params = params.append('customerCode', customerCode ?? '');
    if (firstName !== undefined) params = params.append('firstName', firstName ?? '');
    if (lastName !== undefined) params = params.append('lastName', lastName ?? '');
    if (email !== undefined) params = params.append('email', email ?? '');

    var apiUrl = this.baseUrl + '/Customer/SearchCustomer?' +  params;

    return this.http.get<IAllCustomer[]>(apiUrl)

  }
}
