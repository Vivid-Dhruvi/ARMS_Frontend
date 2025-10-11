import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InvoiceapiService {
  constructor(private http: HttpClient) { }

  // --- Real API Calls ---
  getInvoice(params?: any): Observable<any> {
    return this.http.get<any>('/invoices', {
      params,
    });
  }

  getInvoiceById(id: string): Observable<any> {
    return this.http.get<any>(`/invoices/${id}`, {
    });
  }

  createInvoice(data: any): Observable<any> {
    return this.http.post<any>('/invoices', data, {
    });
  }

  updateInvoice(id: string, data: any): Observable<any> {
    return this.http.put<any>(`/invoices/${id}`, data, {
    });
  }

  deleteInvoice(id: string): Observable<any> {
    return this.http.delete<any>(`/invoices/${id}`, {
    });
  }

  getApprovedProformas(): Observable<any> {
    return this.http.get<any>('/invoices/approved-proformas', {
    });
  }

  createInvoiceFromProforma(proformaId: string, data: any): Observable<any> {
    return this.http.post<any>(`/invoices/from-proforma/${proformaId}`, data, {
    });
  }

  getInvoiceStatistics(): Observable<any> {
    return this.http.get<any>('/invoices/statistics', {
    });
  }

  getInvoiceFilterOptions(): Observable<any> {
    return this.http.get<any>('/invoices/filter-options', {
    });
  }

  // Get contracts for a specific invoice
  getInvoiceContracts(invoiceId: number): Observable<any> {
    return this.http.get<any>(`/invoices/${invoiceId}/contracts`, {
    });
  }

  // Get all proforma invoice contracts (for proforma module)
  getProformaInvoiceContracts(params?: any): Observable<any> {
    let queryParams = '';
    if (params) {
      const searchParams = new URLSearchParams();
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
          searchParams.append(key, params[key]);
        }
      });
      queryParams = searchParams.toString() ? `?${searchParams.toString()}` : '';
    }
    return this.http.get<any>(`/proforma-invoice-contracts${queryParams}`, {
    });
  }

  // Get specific proforma invoice contract (for calculation page)
  getProformaInvoiceContractById(contractId: number): Observable<any> {
    return this.http.get<any>(`/proforma-invoice-contracts/${contractId}`, {
    });
  }

  // Invoice Booking APIs for Admin
  getInvoiceBooking(params?: any): Observable<any> {
    return this.http.get<any>('/invoice-booking', {
      params,
    });
  }

  getInvoiceBookingById(id: string): Observable<any> {
    return this.http.get<any>(`/invoice-booking/${id}`, {
    });
  }

  getInvoiceBookingFilterOptions(): Observable<any> {
    return this.http.get<any>('/invoice-booking/filter-options', {
    });
  }

  // Update contract processing status
  updateContractProcessingStatus(contractId: string, processed: boolean): Observable<any> {
    return this.http.put<any>(`/invoices/contracts/${contractId}/processing-status`, {
      processed: processed
    }, {
    });
  }

  // Generate invoice
  generateInvoice(invoiceData: any): Observable<any> {
    return this.http.post<any>('/invoices/generate', invoiceData, {
    });
  }


}
