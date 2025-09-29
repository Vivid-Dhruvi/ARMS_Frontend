import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

interface filterData {
  keywords: string;
  sortBy: string;
  sortDir: string;
  pageSize: number;
  pageNumber: number;
  filters: { [key: string]: any };
}

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient, private router: Router) {}

  loginUser(params: any): Observable<any> {
    const formData = new FormData();
    for (const key in params) {
      if (params.hasOwnProperty(key)) {
        formData.append(key, params[key]);
      }
    }

    return this.http
      .post<any>(`${this.apiUrl}/login`, formData, {        
      })
      .pipe(
        tap((response) => {
          if (response && response.token) {
            localStorage.setItem('authToken', response.token);

            if (response.user) {
              // if (response.user.status === 'active') {

              let userType = '';
              if (response.user.certified_agencies)
                userType = 'certified_agencies';
              else if (response.user.client_private)
                userType = 'client_private';
              else if (response.user.client_government)
                userType = 'client_government';
              else if (response.user.client_individual)
                userType = 'client_individual';
              else if (response.user.user_staff) userType = 'user_staff';

              localStorage.setItem(
                'user',
                JSON.stringify(response?.user ?? '')
              );
              localStorage.setItem('user_type', response.user.type ?? '');
              localStorage.setItem(
                'userId',
                JSON.stringify(response.user.id ?? '')
              );

              // switch (userType) {
              //   case 'certified_agencies':
              //     localStorage.setItem(
              //       'user',
              //       JSON.stringify(response.user.certified_agencies.name ?? '')
              //     );
              //     localStorage.setItem(
              //       'company_name',
              //       response.user.certified_agencies.company_name ?? ''
              //     );
              //     break;
              //   case 'client_private':
              //     localStorage.setItem(
              //       'user',
              //       JSON.stringify(response.user.client_private.name ?? '')
              //     );
              //     localStorage.setItem(
              //       'company_name',
              //       response.user.client_private.company_name ?? ''
              //     );
              //     break;
              //   case 'client_government':
              //     localStorage.setItem(
              //       'user',
              //       JSON.stringify(response.user.client_government.name ?? '')
              //     );
              //     localStorage.setItem(
              //       'company_name',
              //       response.user.client_government.department_name ?? ''
              //     );
              //     break;
              //   case 'client_individual':
              //     localStorage.setItem(
              //       'user',
              //       JSON.stringify(response.user.client_individual.name ?? '')
              //     );
              //     break;
              //   case 'user_staff':
              //     localStorage.setItem(
              //       'user',
              //       JSON.stringify(response.user.user_staff.staff_name ?? '')
              //     );
              //     break;
              // }
              // }
            }
          }
        })
      );
  }

  logout(): void {
    localStorage.clear();

    // Delay to ensure guards see cleared storage
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 0);
  }

  checkEmailRegistered(email: string) {
    return this.http.post<{ exists: boolean }>(
      `${this.apiUrl}/forgot-password`,
      { email }
    );
  }
}
