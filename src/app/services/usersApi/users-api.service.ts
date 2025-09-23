import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface filterData {
  "keywords": string,
  "sortBy": string,
  "sortDir": string,
  "pageSize": number,
  "pageNumber": number,
  "filters": { [key: string]: any }
}

@Injectable({
  providedIn: 'root'
})
export class UsersApiService {

  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  getUsers(params?: filterData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/users`, params);
  }

  createUser(params?: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, params).pipe(
      tap((response) => {
        console.log('User created:', response);
      })
    );
  }

  departmentList():Observable<any>{
    return this.http.get(`${this.apiUrl}/departments`)
  }

  forgetPassword ( params :any):Observable<any>{
     return this.http.post<any>(`${this.apiUrl}/reset-password?${params}`,{}).pipe(
      tap((response) => {
        console.log('User created:', response);
      })
    );
  }
}
