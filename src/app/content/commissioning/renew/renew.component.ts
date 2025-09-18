
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import {
  ListTableComponent,
  TableHeader,
} from '../../../components/list-table/list-table.component';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { filter } from 'rxjs';
import { UsersApiService } from '../../../services/usersApi/users-api.service';
import { VerificationFormComponent } from '../verification-form/verification-form.component';
import { TermsAndConditionsComponent } from '../terms-and-conditions/terms-and-conditions.component';
import { RenewTermsComponent } from '../renew-terms/renew-terms.component';

@Component({
  selector: 'app-renew',
  standalone: true,
  imports: [
      CommonModule,
      NzFormModule,
      NzCheckboxModule,
      ReactiveFormsModule,
      NzButtonModule,
      NzModalModule,
      NzIconModule,
      NzDividerModule,
      NzGridModule,
      NzImageModule,
      VerificationFormComponent
    ],
  templateUrl: './renew.component.html',
  styleUrl: './renew.component.scss'
})
export class RenewComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private users: UsersApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute
  ) {
  }


  roleId = localStorage.getItem('user_role') // 1: Admin, 2: Client, 3: Staff
  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  termsOpen: boolean = true;

  userId: any = localStorage.getItem('userId') ?? '';


  filterData = {
    keywords: '',
    sortBy: 'status',
    sortDir: 'asc',
    pageSize: 10,
    pageNumber: 1,
    filters: {
      userId: this.userId
    },
  };
  loadingState = false;
  defaultSort = undefined;
  service = undefined;

  async ngOnInit() {
    console.log('ngOnInit NewComponent', this.roleId, this.userId);
    await this.getUsersList();

    // if(this.userId){
    //     this.setUserId(this.userId, true); // don't navigate again if already on this route
    // }

    if (this.roleId == '2') {
      if (this.termsOpen) {
        console.log('Open Terms and Conditions Modal');
        this.modal.create({
          nzContent: RenewTermsComponent,
          // nzFooter: null,
          nzOkText: "Kunci Masuk Pentauliahan Pembaharuan",
              nzCancelText: "Batalkan",
          nzWidth: 985,
          nzOnCancel: () => {
            this.router.navigate(['/dashboard/commissioning/list']);
          },
          nzOnOk: () => {

            this.modal.create({
              nzContent: TermsAndConditionsComponent,
              // nzFooter: null,
              nzOkText: "Saya Faham dan Bersetuju ",
              nzCancelText: "Batalkan",
              nzWidth: 985,
              nzOnCancel: () => {
                this.router.navigate(['/dashboard/commissioning/list']);
              },
              nzOnOk: () => {
                this.termsOpen = false;
              },
            });
          },
        });
      }
    } else {
      this.termsOpen = false
    }


    // Subscribe to paramMap to detect changes in userId
    // this.route.paramMap.subscribe((params) => {
    //   const userId = params.get('userId');
    //   if (userId) {
    //     this.setUserId(userId, false); // don't navigate again if already on this route
    //   }
    // });
  }

  // setUserId(id: any, navigate: boolean = true) {
  //   this.userId = id;
  //   // if (navigate) {
  //   //   this.router.navigate(['/dashboard/commissioning/new', id]);
  //   // }
  // }

  async getUsersList() {
    this.loadingState = true;
    this.users.getUsers(this.filterData).subscribe({
      next: (data) => {
        console.log('getUsersList', data)
        this.loadingState = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.loadingState = false;
      },
    });
  }

  closeTerms() {
    this.termsOpen = false;
  }
}
