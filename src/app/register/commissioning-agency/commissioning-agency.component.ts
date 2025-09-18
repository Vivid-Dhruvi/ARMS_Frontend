import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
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
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';



import { TermsAndConditionsComponent } from '../terms-and-conditions/terms-and-conditions.component';
import { NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { Subscription, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { NzRadioModule } from 'ng-zorro-antd/radio';

@Component({
  selector: 'app-commissioning-agency',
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
    NzDatePickerModule,
    NzRadioModule,
    CommonModule,
    // FormsModule,
  ],
  providers: [NzModalService, NzMessageService],
  templateUrl: './commissioning-agency.component.html',
  styleUrl: './commissioning-agency.component.scss'
})
export class CommissioningAgencyComponent {

  agencyForm: FormGroup;
  radioValue = '';


  @Output() submitted = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private message: NzMessageService,
    private router: Router
  ) {
    this.agencyForm = this.fb.group({
      user_type_id: [1, Validators.required],
      commissionType: ['sdnbhd', Validators.required],
      certified_agency_ssm_no: [null],
      certified_agency_company_name: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      phone_no: [null, Validators.required],
      client_agency_pic_id: [null, Validators.required],
      certified_agency_ssm_file: [[]],
      formD: [[]],
      termsChecked: [false, Validators.requiredTrue],
      endDate: [null]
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

    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent:
        'Sila pastikan semua maklumat dan dokumen adalah lengkap dan betul sebelum meneruskan.',
      nzOkText: 'Ya',
      nzCancelText: 'Tidak',
      nzIconType: 'warning',
      nzOnOk: () =>
        new Promise<void>((resolve) => {
          this.submitted.emit(true);
            resolve();
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 3000);
        }),
      nzOnCancel: () => {},
    });
  }
}
