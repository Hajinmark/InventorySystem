import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAddCategory, IFetchCategory, IUpdateCategory } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  getAllCategories() : Observable<IFetchCategory[]>
  {
    var apiUrl = 'https://localhost:7169/api/Category/DisplayAllCategories';
    return this.http.get<IFetchCategory[]>(apiUrl);
  }

  createCategory(data : IAddCategory) :  Observable<IAddCategory>
  {
    var url = 'https://localhost:7169/api/Category/CreateCategory';
    return this.http.post<IAddCategory>(url, data);
  }

  extractCategory() : Observable<Blob>
  {
    var url = 'https://localhost:7169/api/Category/ExtractCategoriesExcel';
    return this.http.get(url, { responseType: 'blob' });
  }

  deleteCategory(categoryId : string) : Observable<string>
  {
    var url = 'https://localhost:7169/api/Category/InactiveCategory?categoryId=';
    return this.http.put<string>(url + categoryId, null);
  }

  updateCategory(categoryId : string, data : IUpdateCategory) : Observable<IUpdateCategory>
  {
    var url = 'https://localhost:7169/api/Category/UpdateCategory?categoryId=';
    return this.http.put<IUpdateCategory>(url + categoryId, data);
  }

  getCategoryByName(categoryname : string) : Observable<IFetchCategory[]>
  {
    var url = 'https://localhost:7169/api/Category/GetCategoryByName?categoryName=';
    return this.http.get<IFetchCategory[]>(url + categoryname);
  }
}
