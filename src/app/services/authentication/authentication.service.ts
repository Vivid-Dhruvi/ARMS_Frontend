import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}


  loginUser(params: { id: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, params).pipe(
      tap((response) => {
        console.log('Login response:', response, response.token);
        if (response && response.token) {
          console.log('Storing auth token in localStorage');
          localStorage.setItem('authToken', response.token);

          if (response.user) {
            console.log('User data:', response.user.status, response.user.role_id, response.user.user_type_id);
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
              else if (response.user.user_staff)
                userType = 'user_staff';

              console.log('Determined user type:', userType);
              localStorage.setItem('user',JSON.stringify(response?.user ?? ''))
              localStorage.setItem('user_type',JSON.stringify(response.user.type ?? ''))
              localStorage.setItem('userId',JSON.stringify(response.user.id ?? ''))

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

              console.log('Stored user info in localStorage', localStorage);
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
    return this.http.post<{ exists: boolean }>(`${this.apiUrl}/forgot-password`, {email} );
  }

}
