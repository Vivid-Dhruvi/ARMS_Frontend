import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface filterData {
  search: string;
  status: string;
  sortDir: string;
  limit: number;
  offset: number;
  filters: { [key: string]: any };
}

@Injectable({
  providedIn: 'root',
})
export class CommissioningApiService {
  private apiUrl = `${environment.apiUrl}/commision`;
  private authToken = localStorage.getItem('authToken') || '';
  constructor(private http: HttpClient) {}

 getCommissionings(params?: filterData): Observable<any> {
  let httpParams = new HttpParams()    
    .set('limit', params?.limit?.toString() || '10')
    .set('offset', params?.offset?.toString() || '1');
  if (params?.search) {
    httpParams = httpParams.set('search', params.search);
  }
  if (params?.status) {
    httpParams = httpParams.set('status', params.status);
  }
  return this.http.get<any>(`${this.apiUrl}`, {
    headers: {
      Authorization: `Bearer ${this.authToken}`
    },
    params: httpParams
  });
}

  getCommissioningDummy() {
    return {
      companyProfile: {
        establishmentDate: '2001-05-15',
        authorizedCapital: 5000000,
        issuedCapital: 3000000,
        latestAddress: '123 Business Park, Jalan Damansara, 50490 Kuala Lumpur',
      },
      director: [
        {
          name: 'Tan Sri Ahmad Bin Ali',
          position: 'Chief Executive Officer',
          address: '45 Jalan Tun Razak, 50400 Kuala Lumpur',
          nationality: 'Malaysian',
          icNo: '800101-14-5678',
        },
      ],
      shareholder: [
        {
          name: 'Dato’ Lim Siew Ling',
          nationality: 'Malaysian',
          totalShare: 250000,
        },
      ],
      clientBudget: [
        {
          name: 'Kementerian Pembangunan Usahawan',
          annualBudget: 1200000,
          spentBudget: 800000,
        },
      ],
      personnel: {
        management: {
          citizen: 5,
          foreigner: 0,
          bumiputera: 2,
          nonBumiputera: 3,
        },
        executive: {
          citizen: 12,
          foreigner: 1,
          bumiputera: 7,
          nonBumiputera: 6,
        },
        jrExecutive: {
          citizen: 20,
          foreigner: 2,
          bumiputera: 10,
          nonBumiputera: 12,
        },
        clerical: {
          citizen: 8,
          foreigner: 0,
          bumiputera: 5,
          nonBumiputera: 3,
        },
        lowStaff: {
          citizen: 15,
          foreigner: 3,
          bumiputera: 9,
          nonBumiputera: 9,
        },
      },
      bankGuarantee: {
        companyName: 'Maybank Berhad',
        registrationNo: '123456-V',
        appointmentLetter: new File(['Dummy content for appointmentLetter'], 'appointmentLetter.pdf', {
          type: 'application/pdf',
        }),
      },

      documents: {
        form1: new File(['Dummy content for Form 1'], 'form1.pdf', {
          type: 'application/pdf',
        }),
        form2: new File(['Dummy content for Form 2'], 'form2.pdf', {
          type: 'application/pdf',
        }),
        form3: new File(['Dummy content for Form 3'], 'form3.pdf', {
          type: 'application/pdf',
        }),
        form4: new File(['Dummy content for Form 4'], 'form4.pdf', {
          type: 'application/pdf',
        }),
        form5: new File(['Dummy content for Form 5'], 'form5.pdf', {
          type: 'application/pdf',
        }),
        form6: new File(['Dummy content for Form 6'], 'form6.pdf', {
          type: 'application/pdf',
        }),
        form7: new File(['Dummy content for Form 7'], 'form7.pdf', {
          type: 'application/pdf',
        }),
      },
      acknowledgement: true,
    };
  }

  getCommissioningStatusDummy(): Observable<any> {
    return new Observable((observer) => {
      observer.next({
        id: 1,
        status: 1, // 1 = draft, 2 = under review, 3 = updating, 4 = passed, 5 = submitted, 6 = query
        process: 1, // 1 = commissioning form, 2 = bank guarantee
        commissioningType: 1, // 1 = new, 2 = renewal
      });
      observer.complete();
    });
  }
  // store commisionings
  storeCommission(formData : any){
    return this.http.post<any>(`${environment.apiUrl}/commision/store`,formData);
  }

  getCommissioningById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
  updateCommission( formData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/update`, formData);
  }
}
