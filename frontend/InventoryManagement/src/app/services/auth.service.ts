import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ILoginResponse } from '../models/login';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  //constructor() { }
  private baseUrl = API_CONFIG.baseUrl;
  http = inject(HttpClient);

  userLogin(username : string, password : string) : Observable<ILoginResponse>
  {
    var apiUrl = this.baseUrl + '/User/Login';
    return this.http.post<ILoginResponse>(apiUrl, {username,password})
  }
}
