import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BankguaranteeApiService {
private apiUrl = `${environment.apiUrl}/bank-guarantee`;

  constructor(private http: HttpClient) {}
    submitBankGauranteeByAgency(payload: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/store`, payload);
  }

  draftBankGauranteeByAgency(payload: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/update`, payload);
  }

  getBankguaranteeById(id: any): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
   updateStatus(formData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/update-status`, formData);
  }
  downloadPdfs(formData: any): Observable<any>{
    return this.http.post(`${this.apiUrl}/download`, formData, { responseType: 'blob' });
  }

}
