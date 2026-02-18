import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { HttpClient } from '@angular/common/http';
import { IProducts, NewProduct, UpdateProduct } from '../models/product';
import { Observable } from 'rxjs';
import { IFetchCategory } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) { }

  fetchProducts () : Observable<IProducts[]>
  {
    var apiUrl = this.baseUrl + '/Product/FetchProducts';
    return this.http.get<IProducts[]>(apiUrl);
  }

  fetchCategory () : Observable<IFetchCategory[]>
  {
    var apiUrl = this.baseUrl + '/Category/DisplayAllCategories';
    return this.http.get<IFetchCategory[]>(apiUrl);
  }

  addNewProducts (data : NewProduct) : Observable<NewProduct>
  {
    var apiUrl = this.baseUrl + '/Product/AddNewProduct';
    return this.http.post<NewProduct>(apiUrl, data)
  }
  
  inactiveProduct(productId : string) : Observable<string>
  {
    var apiUrl = this.baseUrl + '/Product/SetInactiveProduct?productId=' + productId;
    return this.http.put<string>(apiUrl, null);
  }

  updateProduct(productId : string, product : UpdateProduct) : Observable<UpdateProduct>
  {
    var apiUrl = this.baseUrl + '/Product/UpdateProducts?productId=';
    return this.http.put<UpdateProduct>(apiUrl + productId, product);
  }

  searchProductByName(data : string) : Observable<IProducts[]>
  {
    var apiUrl = this.baseUrl + '/Product/FetchProductsByName?productName=';
    return this.http.get<IProducts[]>(apiUrl + data);
  }

}
