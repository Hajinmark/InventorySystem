import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IAddSupplier, IFetchSupplier, IUpdateSupplier } from '../models/supplier';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) { }
  
  fetchSuppliers() : Observable<IFetchSupplier[]>
  {
    var apiUrl = 'https://localhost:7169/api/Supplier/GetAllSuppliers';
    return this.http.get<IFetchSupplier[]>(apiUrl);
  }

  fetchCities() : Observable<any[]>
  {
    var apiUrl = 'https://psgc.gitlab.io/api/cities/';
    return this.http.get<any[]>(apiUrl);
  }

  addSupplier(data : IAddSupplier) : Observable<IAddSupplier>
  {
    var apiUrl = 'https://localhost:7169/api/Supplier/AddSupplier';
    return this.http.post<IAddSupplier>(apiUrl, data);
  }

  setToInactiveSupplier(supplierId : string) : Observable<string>
  {
    var apiUrl = this.baseUrl+'/Supplier/SetToInactiveSupplier?supplierId=';
    return this.http.put<string>(apiUrl + supplierId, null);
  }
  
  updateSupplier(supplierId: string, updateSupplier: IUpdateSupplier) : Observable<IUpdateSupplier>
  {
    var apiUrl = 'https://localhost:7169/api/Supplier/UpdateSupplier?supplierId=';
    return this.http.put<IUpdateSupplier>(apiUrl + supplierId, updateSupplier);
  }

  loadSearchName(companyName : string) : Observable<IFetchSupplier[]>
  {
    var apiUrl = this.baseUrl+'/Supplier/SearchByCompanyName?companyName=';
    return this.http.get<IFetchSupplier[]>(apiUrl + companyName);
  }
}
