import { inject, Injectable } from '@angular/core';
import { IUserDetails, IUserUpdate } from '../models/userprofile';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserprofileService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient)
  {

  }

  UserDetails(username : string) : Observable<IUserDetails[]>
  {
    const apiUrl = this.baseUrl + "/User/FetchUserDetails?username=" + username;
    return this.http.get<IUserDetails[]>(apiUrl);
  }

  UserUpdate(data : IUserUpdate, username : string) : Observable<IUserUpdate>
  {
    const apiUrl = this.baseUrl + "/User/UpdateUserProfile?username="+username;
    return this.http.put<IUserUpdate>(apiUrl,data);
  }
}
