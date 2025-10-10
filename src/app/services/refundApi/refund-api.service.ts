import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface filterData {
  keywords: string;
  sortBy: string;
  sortDir: string;
  pageSize: number;
  pageNumber: number;
  filters: { [key: string]: any };
}

@Injectable({
  providedIn: 'root'
})
export class RefundApiService {

  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getPackageData(params?: filterData): Observable<any> {
    return this.http.post<any>(this.apiUrl, params);
  }

  getPackage(contractNo: string, user_id?: any): Observable<any> {
    let query = `?contract_no=${contractNo}`;
    if(user_id)
      query = `?contract_no=${contractNo}&user_id=${user_id}`; 
    return this.http.get<any>(
      `${this.apiUrl}/creditadjustment/fetch/contract${query}`
    );
  }

  getPackageById(package_id: string): Observable<any> {
    let query = `?package_id=${package_id}`;
    return this.http.get<any>(
      `${this.apiUrl}/creditadjustment/fetch/get-ad-package-by-id${query}`
    );
  }

submitRefundApprover(payload: any): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/ad-package-refund/request`,
    payload
  );
}

providerApproveCancellation(payload: any): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/ad-package-cancellations/preparer-check`,
    payload
  );
}

  approveCancellation(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-cancellations/approver-check`,
      payload
    );
  }

  approveBPPCancellation(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-refund/bpp-review`,
      payload
    );
  }

  approveApproverRefundAfterBPP(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-refund/approver-refund-ad-package-confirmation`,
      payload
    );
  }

  submitAdjustment(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-refund/select-refund`,
      payload
    );
  }

  approverCompleteCancellation(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-refund/approver-finalized`,
      payload
    );
  }

  provideCreditAdjustment(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/ad-package-refund/preparer-check`,
      payload
    );
  }

}
