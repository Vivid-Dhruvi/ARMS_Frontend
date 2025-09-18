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
export class NotificationService {


  private apiUrl = `${environment.apiUrl}/notifications`;

  constructor(private http: HttpClient) { }

  getNotifications(params?: filterData): Observable<any> {
    return this.http.post<any>(this.apiUrl, params);
  }

  readNotification(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, {});
  }

}
