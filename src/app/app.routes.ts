import { CanActivateFn, Router, Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { RegisterComponent } from './register/register.component';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './content/dashboard/dashboard.component';
import { RefundComponent } from './content/credit-adjustment/refund/refund-list/refund-list.component';
import { LoginComponent } from './login/login.component';
import { ReceiptManualComponent } from './content/credit-adjustment/receipt-manual/receipt-manual.component';
import { ReceiptOnlineComponent } from './content/credit-adjustment/receipt-online/receipt-online.component';
import { ScriptComponent } from './content/advertisement/material/script/script.component';
import { InvoiceComponent } from './content/advertisement/revenue/invoice/invoice.component';
import { NoteCreditDebitComponent } from './content/advertisement/revenue/note-credit-debit/note-credit-debit.component';
import { PenaltyComponent } from './content/advertisement/revenue/penalty/penalty.component';
import { ReminderComponent } from './content/advertisement/revenue/reminder/reminder.component';
import { NewComponent } from './content/commissioning/new/new.component';
import { RenewComponent } from './content/commissioning/renew/renew.component';
import { ListingComponent } from './content/advertisement/package/listing/listing.component';
import { FinancialComponent } from './content/report/financial/financial.component';
import { AuditComponent } from './content/report/audit/audit.component';
import { MaterialsComponent } from './content/advertisement/material/materials/materials.component';
import { UsersComponent } from './content/user-management/users/users.component';
import { AccessComponent } from './content/user-management/access/access.component';
import { inject } from '@angular/core';
import { BillboardComponent } from './content/advertisement/material/script/billboard/billboard.component';
import { TvComponent } from './content/advertisement/material/script/tv/tv.component';
import { RadioComponent } from './content/advertisement/material/script/radio/radio.component';
import { MediaComponent } from './content/advertisement/material/script/media/media.component';
import { DocumentFormComponent } from './content/advertisement/material/script/tv/document-form/document-form.component';
import { TvVerificationFormComponent } from './content/advertisement/material/script/tv/tv-verification-form/tv-verification-form.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ListComponent } from './content/commissioning/list/list.component';
import { ResultPageComponent } from './content/result-page/result-page.component';
import { CommissioningComponent } from './content/result-page/commissioning/commissioning.component';
import { BankGuaranteeComponent } from './content/commissioning/bank-guarantee/bank-guarantee.component';
import { AdvertisementMaterialComponent } from './content/advertisement/material/result-page/advertisement-material/advertisement-material.component';

import { CreateComponent } from './content/advertisement/package/create/create.component';
import { EditComponent } from './content/advertisement/package/edit/edit.component';
import { ReceiptComponent } from './content/advertisement/package/receipt/receipt.component';
import { CreateComponent as CreateReceiptComponent } from './content/advertisement/package/receipt/create/create.component';
import { PackageCancellationComponent } from './content/credit-adjustment/cancel-package/package-cancellation/package-cancellation.component';
import { ListCancelpackageComponent } from './content/credit-adjustment/cancel-package/list-cancelpackage/list-cancelpackage.component';
import { RefundViewComponent } from './content/credit-adjustment/refund/refund-view/refund-view.component';
import { ViewPackageComponent } from './content/credit-adjustment/cancel-package/view-package/view-package.component';
import { RefundLayoutComponent } from './content/credit-adjustment/refund/refund-layout/refund-layout.component';


// Guard: Only allow access if logged in and has allowed role, else redirect
const roleGuard = (allowedRoles: number[]): CanActivateFn => (route, state) => {
  const token = localStorage.getItem('authToken');
  const userRole = Number(localStorage.getItem('user_role'));
  const router = inject(Router);

  if (!token) {
    router.navigate(['/login']);
    return false;
  }
  if (!allowedRoles.includes(userRole)) {
    router.navigate(['/dashboard/home']);
    return false;
  }
  return true;
};

// Guard: Only allow access if logged in, else redirect to login
const authGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('authToken');
  const router = inject(Router);
  if (!token) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};

// Guard: If logged in, redirect to dashboard/home (for landing, login, register)
const redirectIfLoggedIn: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('authToken');
  const router = inject(Router);
  console.log('[redirectIfLoggedIn] token:', token);
  if (token) {
    router.navigate(['/dashboard/home']);
    return false;
  }
  return true;
};

export const routes: Routes = [
  {
    path: '',
    canActivate: [redirectIfLoggedIn],
    component: LandingComponent,
    data: { breadcrumb: 'Home' },
  },
  {
    path: 'register',
    canActivate: [redirectIfLoggedIn],
    component: RegisterComponent,
    data: { breadcrumb: 'Register' },
  },
  {
    path: 'login',
    canActivate: [redirectIfLoggedIn],
    component: LoginComponent,
    data: { breadcrumb: 'Login' },
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
    data: { breadcrumb: 'Forgot Password' },
  },
  {
    path: 'dashboard',
    //canActivate: [authGuard],
    component: LayoutComponent,
    data: { breadcrumb: 'Papan Pemuka' },
    children: [
      {
        path: 'home',
        component: DashboardComponent,
        data: { breadcrumb: 'Papan Pemuka' },
      },
      {
        path: 'commissioning',
        data: { breadcrumb: 'Pentauliahan' },
        children: [
          {
            path: 'list',
            component: ListComponent,
            data: { breadcrumb: 'Pentauliahan Baharu ' },
          },
          {
            path: 'list/:userId',
            component: ListComponent,
            data: { breadcrumb: 'Pentauliahan Baharu ' },
          },
          {
            path: 'new',
            component: NewComponent,
            data: { breadcrumb: 'Pentauliahan Baharu ' },
          },
          {
            path: 'new/:userId',
            component: NewComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'renew',
            component: RenewComponent,
            data: { breadcrumb: 'Pentauliahan Pembaharuan' },
          },
          {
            path: 'renew/:userId',
            component: RenewComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'bank_guarantee',
            component: BankGuaranteeComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'bank_guarantee/:commissionId',
            component: BankGuaranteeComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
        ],
      },
      {
        path: 'advertisement_material',
        data: { breadcrumb: 'Bahan Iklan' },
        children: [
          {
            path: 'script',
            component: ScriptComponent,
            data: { breadcrumb: 'Semakan Skrip' },
          },
          {
            path: 'script/:advertisingId',
            component: ScriptComponent,
            data: { breadcrumb: 'Semakan Skrip' },
          },
          {
            path: 'material',
            component: MaterialsComponent,
            data: { breadcrumb: 'Semakan Bahan Siap' },
          },
          {
            path: 'material/:advertisingId',
            component: MaterialsComponent,
            data: { breadcrumb: 'Semakan Bahan Siap' },
          },
          {
            path: 'billboard',
            component: BillboardComponent,
            data: { breadcrumb: 'Papan Iklan' },
          },
          {
            path: 'billboard/:advertisingId',
            component: BillboardComponent,
            data: { breadcrumb: 'Semakan Skrip' },
          },
          {
            path: 'tv',
            component: TvComponent,
            data: { breadcrumb: 'TV' },
          },
          {
            path: 'tv/:advertisingId',
            component: TvComponent,
            data: { breadcrumb: 'TV' },
          },
          {
            path: 'radio',
            component: RadioComponent,
            data: { breadcrumb: 'Radio' },
          },
          {
            path: 'radio/:advertisingId',
            component: RadioComponent,
            data: { breadcrumb: 'Radio' },
          },
          {
            path: 'media',
            component: MediaComponent,
            data: { breadcrumb: 'Media Digital' },
          },
          {
            path: 'media/:advertisingId',
            component: MediaComponent,
            data: { breadcrumb: 'Media Digital' },
          },
          
          {
            path: 'document-form',
            component: DocumentFormComponent,
            data: { breadcrumb: 'Borang Dokumen' },
          },
           {
            path: 'tv-verification-form',
            component: TvVerificationFormComponent,
            data: { breadcrumb: 'Borang Dokumen' },
          },

        ],
      },
      {
        path: 'advertisement_package',
        data: { breadcrumb: 'Pakej Iklan' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: ListingComponent,
            data: { breadcrumb: 'Senarai Pakej' },
          },
          {
            path: 'list/:packageId',
            component: ListingComponent,
            data: { breadcrumb: 'Senarai Pakej' },
          },
          {
            path: 'create',
            component: CreateComponent,
            data: { breadcrumb: 'Cipta Pakej Iklan' },
          },
          {
            path: 'edit/:packageId',
            component: EditComponent,
            data: { breadcrumb: 'Maklumat Pakej Iklan' },
          },
          {
            path: 'receipt',
            data: { breadcrumb: 'Cipta Resit' },
            children: [
              {
                path: 'create',
                component: CreateReceiptComponent,
                data: { breadcrumb: 'Butiran Resit' },
              },
            ],
          },
          {
            path: 'receipt/:packageId',
            component: ReceiptComponent,
            data: { breadcrumb: 'Maklumat Resit' },
          },
        ],
      },
      {
        path: 'advertisement_revenue',
        data: { breadcrumb: 'Hasil Iklan' },
        children: [
          {
            path: 'invoice',
            component: InvoiceComponent,
            data: { breadcrumb: 'Invois' },
          },
          {
            path: 'note_credit_debit',
            component: NoteCreditDebitComponent,
            data: { breadcrumb: 'Nota/Kredit/Debit' },
          },
          {
            path: 'penalty',
            component: PenaltyComponent,
            data: { breadcrumb: 'Penalti' },
          },
          {
            path: 'reminder',
            component: ReminderComponent,
            data: { breadcrumb: 'Surat Peringatan' },
          },
        ],
      },
      {
        path: 'receipt',
        data: { breadcrumb: 'Resit' },
        children: [
          {
            path: 'manual',
            component: ReceiptManualComponent,
            data: { breadcrumb: 'Resit Manual' },
          },
          {
            path: 'online',
            component: ReceiptOnlineComponent,
            data: { breadcrumb: 'Resit Online' },
          },
        ],
      },
      {
        path: 'refund',
        component: RefundComponent,
        data: { breadcrumb: 'Bayaran (Refund)' },
      },
      {
        path: 'report',
        canActivate: [roleGuard([1, 3])], // Only roles 1 and 3 can access
        data: { breadcrumb: 'Laporan' },
        children: [
          {
            path: 'financial',
            component: FinancialComponent,
            data: { breadcrumb: 'Laporan Kewangan' },
          },
          {
            path: 'audit',
            component: AuditComponent,
            data: { breadcrumb: 'Log Audit' },
          },
        ],
      },
      {
        path: 'user_management',
        canActivate: [roleGuard([1])], // Only role 1 can access
        data: { breadcrumb: 'Pengurusan Pengguna' },
        children: [
          {
            path: 'users',
            component: UsersComponent,
            data: { breadcrumb: 'Senarai Pengguna' },
          },
          {
            path: 'users/:userId',
            component: UsersComponent,
            data: { breadcrumb: 'Senarai Pengguna' },
          },
          {
            path: 'access',
            component: AccessComponent,
            data: { breadcrumb: 'Tetapan Access' },
          },
          {
            path: 'access/:userId',
            component: AccessComponent,
            data: { breadcrumb: 'Tetapan Access' },
          },
        ],
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
        data: { breadcrumb: 'Papan Muka' },
      },
      {
        path: 'credit_adjustment',
        data: { breadcrumb: 'Pelarasan Kredit' },
        children: [
          {
            path: 'cancellation',
            component: ListCancelpackageComponent,
            data: { breadcrumb: 'Senarai Pakej Iklan' },
             children :[
              {
                path:'',
                component : ListCancelpackageComponent,
                data :{breadcrumb: 'Senarai Pakej Iklan'}
              },
              {              
               path:'package_info/:userId',
                component : ViewPackageComponent,
                data :{breadcrumb: 'Maklumat Resit'}
              }            
          ]
          },
          {
            path: 'refund',            
            data: { breadcrumb: 'Senarai Resit' },
            children :[
              {
                path:'',
                component : RefundLayoutComponent,
                data :{breadcrumb: 'Senarai Resit'}
              },
              {              
               path:'receipt_infromation/:userId',
                component : RefundViewComponent,
                data :{breadcrumb: 'Maklumat Resit'}
              }            
          ]
          },
          {
            path: 'new_cancellation',
            component: PackageCancellationComponent,
            data: { breadcrumb: 'Mohon Pembatalan Pakej' },
          },
          {
            path: 'new/:userId',
            component: NewComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'renew',
            component: RenewComponent,
            data: { breadcrumb: 'Pentauliahan Pembaharuan' },
          },
          {
            path: 'renew/:userId',
            component: RenewComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'bank_guarantee',
            component: BankGuaranteeComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
          {
            path: 'bank_guarantee/:commissionId',
            component: BankGuaranteeComponent,
            data: { breadcrumb: 'Pentauliahan' },
          },
        ],
      },
    ],
  },
  {
    path: 'result',
    canActivate: [authGuard],
    component: ResultPageComponent,
    data: { breadcrumb: 'Keputusan' },
    children: [
      {
        path: 'commissioning',
        component: CommissioningComponent,
        data: { breadcrumb: 'Keputusan Pentauliahan' },
      },
    ]
  },
    {
    path: 'result',
    canActivate: [authGuard],
    component: ResultPageComponent,
    data: { breadcrumb: 'Keputusan' },
    children: [
      {
        path: 'advertisement_material',
        component: AdvertisementMaterialComponent,
        data: { breadcrumb: 'Keputusan Bahan Iklan' },
      },
    ]
  },

];
