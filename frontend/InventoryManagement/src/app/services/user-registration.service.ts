import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';
import { Observable } from 'rxjs';
import { IUser, IUserUpdate, ListOfUser } from '../models/user-registration';

@Injectable({
  providedIn: 'root'
})
export class UserRegistrationService {

  private baseUrl = API_CONFIG.baseUrl;

  constructor(private http : HttpClient) { }

  CreateNewUser(data : IUser) : Observable<IUser>
  {
    debugger;
    const apiUrl = this.baseUrl + "/User/UserRegistration";
    return this.http.post<IUser>(apiUrl, data)
  }

  FetchUserDetails() : Observable<ListOfUser[]>
  {
    const apiUrl = this.baseUrl + "/User/FetchUserList";
    return this.http.get<ListOfUser[]>(apiUrl);
  }

  UpdateUserDetails(data : IUserUpdate, username : string) : Observable<IUserUpdate>
  {
    const apiUrl = this.baseUrl + "/User/UpdateUserDetails?username="+username;
    return this.http.put<IUserUpdate>(apiUrl,data);
  }

  filterUsers(username ? : string, firstName ? : string, lastName ?: string, email ?: string) : Observable<ListOfUser[]>
  {
    let params = new HttpParams();

    if(username !== null) params = params.set('username', username ?? "");
    if(firstName !== null) params = params.set('firstName', firstName?? "");
    if(lastName !== null) params = params.set('lastName', lastName ?? "");
    if(email !== null) params = params.set('email', email ?? "");

    const apiUrl = this.baseUrl + "/User/FilterUserDetails?"+params;
    return this.http.get<ListOfUser[]>(apiUrl);
  }
}
