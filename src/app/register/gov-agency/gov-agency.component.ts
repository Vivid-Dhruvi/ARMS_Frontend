import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';



import { TermsAndConditionsComponent } from '../terms-and-conditions/terms-and-conditions.component';
import { NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { Subscription, of } from 'rxjs';

@Component({
  selector: 'app-gov-agency',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzUploadModule,
    NzIconModule,
    NzCheckboxModule,
  ],
  providers: [NzModalService, NzMessageService],
  templateUrl: './gov-agency.component.html',
  styleUrl: './gov-agency.component.scss',
})
export class GovAgencyComponent {
  agencyForm: FormGroup;
    @Output() submitted = new EventEmitter<any>();

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private message: NzMessageService,
    private router: Router
  ) {
    this.agencyForm = this.fb.group({
      user_type_id: [2, Validators.required],
      client_government_department_id: [null, Validators.required],
      client_government_department_name: [null, Validators.required],
      client_government_ptj_no: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      phone_no: [null, Validators.required],      
      client_government_ptj_file: [[], Validators.required],
      termsChecked: [false, Validators.requiredTrue],
    });
  }

  // Dummy upload handler: always succeeds, stores file list
  dummyRequest = (item: NzUploadXHRArgs): Subscription => {
    // Simulate a successful upload
    setTimeout(() => {
      item.onSuccess?.({}, item.file, event);
    }, 0);
    // Return a dummy subscription
    return new Subscription();
  };

  handleChange(info: any, controlName: string): void {
    this.agencyForm.get(controlName)?.setValue(info.fileList);
    this.agencyForm.get(controlName)?.markAsDirty();
    this.agencyForm.get(controlName)?.updateValueAndValidity();
  }

  showTerms(): void {
    this.modal.create({
      nzContent: TermsAndConditionsComponent,
      // nzFooter: null,
      nzOkText: "Saya Faham dan Bersetuju ",
      nzCancelText: "Batalkan",
      nzWidth: 985,
      nzOnCancel: () => {
        this.agencyForm.get('termsChecked')?.setValue(false);
      },
      nzOnOk: () => {
        this.agencyForm.get('termsChecked')?.setValue(true);
      },
    });
  }

  onSubmit(): void {
    if (!this.agencyForm.get('termsChecked')?.value) {
      this.message.warning(
        'Sila baca dan setuju dengan Terma dan Syarat sebelum mendaftar.'
      );
      this.showTerms();
      return;
    }
    if (this.agencyForm.invalid) {
      this.agencyForm.markAllAsTouched();
      return;
    }    
    
    const formData = new FormData();

    const fields = [
      'user_type_id',
      'email',
      'phone_no',
      'client_government_department_id',
      'client_government_ptj_no',
      'client_government_pic_id',
    ];

    fields.forEach((key: string) => {
      const value = this.agencyForm.value[key];

      if (value === null || value === undefined) return;

      if (Array.isArray(value)) {
        // Special handling for file arrays from nz-upload
        if (key === 'client_government_ptj_file' ) {
          value.forEach((fileItem, i) => {
            const file = fileItem.originFileObj || fileItem;
            if (file instanceof File) {
              formData.append(key, file, fileItem.name || file.name);
            }
          });
        } else {
          // Handle other arrays normally
          value.forEach((item, i) => {
            formData.append(`${key}[${i}]`, String(item));
          });
        }
      } else {
        formData.append(key, String(value));
      }
    });
    this.submitted.emit(formData);
    // this.modal.confirm({
    //   nzTitle: 'Adakah anda pasti?',
    //   nzContent:
    //     'Sila pastikan semua maklumat dan dokumen adalah lengkap dan betul sebelum meneruskan.',
    //   nzOkText: 'Ya',
    //   nzCancelText: 'Tidak',
    //   nzIconType: 'warning',
    //   nzOnOk: () =>
    //     new Promise<void>((resolve) => {
    //       this.submitted.emit(true);
    //         resolve();
    //       setTimeout(() => {
    //         this.router.navigate(['/dashboard']);
    //       }, 3000);
    //     }),
    //   nzOnCancel: () => {},
    // });
  }
   // Helper method to check if form field has error and is touched
  isFieldInvalid(fieldName: string): boolean {
    const field = this.agencyForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  // Helper method to get specific error message for a field
  getFieldError(fieldName: string): string {
    const field = this.agencyForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        const fieldLabels: { [key: string]: string } = {
          client_government_department_id :'Kementerian/Jabatan diperlukan',
          client_government_ptj_no: 'Tidak. Kod PTJ diperlukan',
          client_government_department_name: 'Nama Penuh Pegawai diperlukan',
          client_agency_pic_id: 'Nama Penuh Pegawai',
          email: 'Emel diperlukan',
          phone_no: 'No. Telefon diperlukan',
          client_individual_ic_file: 'Salinan Kad Pengenalan',
        };
        return `Sila isi ${fieldLabels[fieldName]}!`;
      }
      if (field.errors['email']) {
        return 'Format emel tidak sah!';
      }
    }
    return '';
  }
}
