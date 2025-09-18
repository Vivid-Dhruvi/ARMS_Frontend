import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, RequiredValidator, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzUploadChangeParam, NzUploadFile, NzUploadModule } from 'ng-zorro-antd/upload';
import { debounceTime, distinctUntilChanged, map, Observable } from 'rxjs';
import { UsersApiService } from '../../../../services/usersApi/users-api.service';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [
    CommonModule,
    NzFormModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzInputModule,
    NzGridModule,
    NzImageModule,
    NzDescriptionsModule,
    // NzDescriptionsItemComponent,
    NzUploadModule,
    NzSelectModule,
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent implements OnInit{

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private image: NzImageService,
    private message: NzMessageService,
    private http: HttpClient,
    private users: UsersApiService,
  ){}

  @Input() roleId: any = localStorage.getItem('user_role'); // 1: Admin, 2: Client, 3: Staff
  @Input() formData: any;
  @Input() packageForm!: FormGroup;


  filterData = {
    keywords: '',
    sortBy: 'status',
    sortDir: 'asc',
    pageSize: 10,
    pageNumber: 1,
    filters: {
      id: '',
      status: ''
    },
  };

  previewFile = (file: NzUploadFile): Observable<string> => {
    console.log('Your upload file:', file);
    return this.http
      .post<{ thumbnail: string }>(`https://next.json-generator.com/api/json/get/4ytyBoLK8`, {
        body: file
      })
      .pipe(map(res => res.thumbnail));
  };

  loading = false;

  ngOnInit(): void {
    this.packageForm = this.fb.group({
      clientCategory: [null, Validators.required],
      clientId: [null, Validators.required],
      company_name: [{ value: null, disabled: true }],
      user_type_name: [{ value: null, disabled: true }],
      package: [null, Validators.required],
    });

    this.packageForm.get('clientId')?.valueChanges
    .pipe(
      debounceTime(300),          // wait 300ms after typing stops
      distinctUntilChanged()      // only emit if value actually changed
    )
    .subscribe(value => {
      console.log("Client ID changed to:", value);
      this.getUserDetails(value);
    });
  }

  getUserDetails(id: any): void {
    switch(this.packageForm.get('clientCategory')?.value) {
      case '1': // Client
        this.filterData.filters.status = 'active';
        break;
      case '2': // Company
        this.filterData.filters.status = 'inactive';
        break;
      default:
        this.filterData.filters.status = '';
    }

    if (id) {
      this.filterData.filters.id = id;
      this.users.getUsers(this.filterData).subscribe({
        next: (res) => {
          console.log('User details:', res);
          this.packageForm.patchValue({
            company_name: res.content[0].company_name,
            user_type_name: res.content[0].user_type_name
          });
        },
        error: (err) => {
          console.error('Error fetching user details:', err);
          this.packageForm.patchValue({
            company_name: '',
            user_type_name: ''
          });
          this.message.error('Gagal mendapatkan maklumat pengguna. Sila semak ID pengguna.');
        }
      });
    }
  }

  onSubmit(roleId: any): void {
    if (this.packageForm.valid) {
      console.log('Form Submitted:', this.packageForm.value);
      this.message.success('Borang berjaya dihantar!');
      // Here you can handle the form submission, e.g., send data to the server
    } else {
      console.log('Form is invalid:', this.packageForm);
      this.message.error('Sila lengkapkan semua medan yang diperlukan.');
      Object.values(this.packageForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
