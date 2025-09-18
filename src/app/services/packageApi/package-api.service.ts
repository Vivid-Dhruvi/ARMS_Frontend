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
export class PackageApiService {

  private apiUrl = `${environment.apiUrl}/advertising`;

  constructor(private http: HttpClient) {}

  getPackageData(params?: filterData): Observable<any> {
    return this.http.post<any>(this.apiUrl, params);
  }

  getPackageDataDummy(): Observable<any> {
    return new Observable((observer) => {
      observer.next({
        id: 1,
        contractNo: 'RTM/IKL/2025/001',
        clientName: 'Media Kreatif Sdn.Bhd',
        clientCode: 'A-2345',
        mediaType: '1',
        itemDesc: '',
        itemAmount: null,
        roundingAmount: '',
        totalAmount: '',
        packageDocument: {
          name: 'Dokumen Pakej Iklan RTM/IKL/2025/001.pdf',
          url: 'https://example.com/package-documents/RTM-IKL-2025-001.pdf',
          size: '2.5 MB',
          mimeType: 'application/pdf'
        },
        claimLetter: {
          name: 'Dokumen Pakej Iklan RTM/IKL/2025/001.pdf',
          url: 'https://example.com/package-documents/RTM-IKL-2025-001.pdf',
          size: '2.5 MB',
          mimeType: 'application/pdf'
        },
        paymentProof: {
          name: 'Bukti Pembayaran RTM/IKL/2025/001.pdf',
          url: 'https://example.com/payment-proofs/RTM-IKL-2025-001.pdf',
          size: '1.2 MB',
          mimeType: 'application/pdf'
        },
        picName: '',
        picPhone: '',
        remark: '',
      });
      observer.complete();
    });
  }
}
