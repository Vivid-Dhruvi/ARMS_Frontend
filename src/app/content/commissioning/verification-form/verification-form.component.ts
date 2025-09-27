import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { FilePreviewComponent } from '../../../components/file-preview/file-preview.component';
import { CommissioningApiService } from '../../../services/commissioningApi/commissioning-api.service';
import { DownloadReportService } from '../../../services/downloadReport/download-report.service';
import {
  StepsComponent,
  StepsProperties,
} from '../../../components/steps/steps.component';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import {
  NzDescriptionsItemComponent,
  NzDescriptionsModule,
} from 'ng-zorro-antd/descriptions';
import {
  NzUploadChangeParam,
  NzUploadFile,
  NzUploadModule,
} from 'ng-zorro-antd/upload';
import { NzRadioComponent, NzRadioModule } from 'ng-zorro-antd/radio';
import {
  NzOptionComponent,
  NzSelectComponent,
  NzSelectModule,
} from 'ng-zorro-antd/select';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'commissioning-verification-form',
  standalone: true,
  imports: [
    CommonModule,
    NzFormModule,
    NzCheckboxModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzInputModule,
    NzDividerModule,
    NzGridModule,
    NzImageModule,
    NzDescriptionsModule,
    NzDescriptionsItemComponent,
    StepsComponent,
    NzDatePickerModule,
    NzUploadModule,
    NzRadioModule,
    NzSelectModule,
    FormsModule,
  ],
  templateUrl: './verification-form.component.html',
  styleUrl: './verification-form.component.scss',
})
export class VerificationFormComponent {
  validationMessages = {
    information: {
      registration_no: { required: 'Medan ini diperlukan' },
      mof_start_date: { required: 'Medan ini diperlukan' },
      mof_end_date: { required: 'Medan ini diperlukan' },
      cp_registration_no: { required: 'Medan ini diperlukan' },
      company_established_date: { required: 'Medan ini diperlukan' },
      authorized_capital: {
        required: 'Medan ini diperlukan',
      },
      issued_capital: {
        required: 'Medan ini diperlukan',
      },
      office_address: { required: 'Medan ini diperlukan' },
    },
    directors: {
      name: { required: 'Medan ini diperlukan' },
      position: { required: 'Medan ini diperlukan' },
    address: { required: 'Medan ini diperlukan' },
    nationality: { required: 'Medan ini diperlukan' },
    ic_no: { required: 'Medan ini diperlukan' },
    },
    managing_directors: {
      name: { required: 'Medan ini diperlukan' },
      position: { required: 'Medan ini diperlukan' },
      address: { required: 'Medan ini diperlukan' },
      nationality: { required: 'Medan ini diperlukan' },
      ic_no: { required: 'Medan ini diperlukan' },
    },
    secretaries: {
      name: { required: 'Medan ini diperlukan' },
      position: { required: 'Medan ini diperlukan' },
      address: { required: 'Medan ini diperlukan' },
      nationality: { required: 'Medan ini diperlukan' },
      ic_no: { required: 'Medan ini diperlukan' },
    },
    shareholders: {
      name: { required: 'Medan ini diperlukan' },
      nationality: { required: 'Medan ini diperlukan' },
      total_share: { required: 'Medan ini diperlukan' },
    },
    clients: {
      name: { required: 'Medan ini diperlukan' },
      annual_budget: { required: 'Medan ini diperlukan' },
      spent_budget: { required: 'Medan ini diperlukan' },
    },
    personnel: {
      management: {
        citizen: { required: 'Medan ini diperlukan' },
        foreigner: { required: 'Medan ini diperlukan' },
        bumiputera: { required: 'Medan ini diperlukan' },
        nonBumiputera: { required: 'Medan ini diperlukan' },
      },
      executive: {
        citizen: { required: 'Medan ini diperlukan' },
        foreigner: { required: 'Medan ini diperlukan' },
        bumiputera: { required: 'Medan ini diperlukan' },
        nonBumiputera: { required: 'Medan ini diperlukan' },
      },
      jr_executive: {
        citizen: { required: 'Medan ini diperlukan' },
        foreigner: { required: 'Medan ini diperlukan' },
        bumiputera: { required: 'Medan ini diperlukan' },
        nonBumiputera: { required: 'Medan ini diperlukan' },
      },
      clerical: {
        citizen: { required: 'Medan ini diperlukan' },
        foreigner: { required: 'Medan ini diperlukan' },
        bumiputera: { required: 'Medan ini diperlukan' },
        nonBumiputera: { required: 'Medan ini diperlukan' },
      },
      low_staff: {
        citizen: { required: 'Medan ini diperlukan' },
        foreigner: { required: 'Medan ini diperlukan' },
        bumiputera: { required: 'Medan ini diperlukan' },
        nonBumiputera: { required: 'Medan ini diperlukan' },
      },
    },
  };
  validationMessages2: { [key: string]: any } = {
    documents: {
      ssm: {
        fileRequired: 'Sijil Pendaftaran SSM diperlukan',
        fileTooLarge: 'Saiz fail melebihi had ({{ maxSize }}MB)',
      },
      // ... other document messages
    },
  };
getValidationError3(controlPath: string[]): string {
  const control = this.verificationForm.get(controlPath);
  
  if (control && control.errors && control.touched) {
    const errors = control.errors;
    const firstErrorKey = Object.keys(errors)[0];

    // Handle array paths like ['directors', '0', 'name']
    let messages: any = this.validationMessages;
    
    for (const key of controlPath) {
      // If key is a number (array index), skip to the next level
      if (!isNaN(Number(key))) {
        continue;
      }
      messages = messages[key];
      if (!messages) break;
    }

    return messages && messages[firstErrorKey] 
      ? messages[firstErrorKey] 
      : 'Ralat pengesahan';
  }
  return '';
}
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private commissioning: CommissioningApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute,
    private downloadReport: DownloadReportService,
    private message: NzMessageService
  ) {
    this.verificationForm = this.fb.group({
      information: this.fb.group({
        user_type_id: [null],
        companyName: [{ value: null, disabled: true }],
        ssmNo: [null],
        picName: [null],
        email: [null],
        phoneNumber: [null],
        businessEndDate: [null],
        registration_no: [null, [Validators.required]],
        mof_start_date: [null, [Validators.required]],
        mof_end_date: [null, [Validators.required]],
        company_established_date: [null, [Validators.required]],
        cp_registration_no: [null, [Validators.required]],
        authorized_capital: [
          null,
          [Validators.required],
        ],
        issued_capital: [
          null,
          [Validators.required],
        ],
        office_address: [null, [Validators.required]],
        status: [null],
      }),
      directors: this.fb.array([this.createDirectorGroup()]),
      managing_directors: this.fb.array([this.createManagingDirectorGroup()]),
      secretaries: this.fb.array([this.createSecretaryGroup()]),
      shareholders: this.fb.array([this.createShareholder()]),
      clients: this.fb.array([this.createClient()]),
      personnel: this.fb.group({
        management: this.fb.group({
          citizen: [null, [Validators.required]],
          foreigner: [null, [Validators.required]],
          bumiputera: [null, [Validators.required]],
          nonBumiputera: [null, [Validators.required]],
          status: [null],
        }),
        executive: this.fb.group({
          citizen: [null, [Validators.required]],
          foreigner: [null, [Validators.required]],
          bumiputera: [null, [Validators.required]],
          nonBumiputera: [null, [Validators.required]],
          status: [null],
        }),
        jr_executive: this.fb.group({
          citizen: [null, [Validators.required]],
          foreigner: [null, [Validators.required]],
          bumiputera: [null, [Validators.required]],
          nonBumiputera: [null, [Validators.required]],
          status: [null],
        }),
        clerical: this.fb.group({
          citizen: [null, [Validators.required]],
          foreigner: [null, [Validators.required]],
          bumiputera: [null, [Validators.required]],
          nonBumiputera: [null, [Validators.required]],
          status: [null],
        }),
        low_staff: this.fb.group({
          citizen: [null, [Validators.required]],
          foreigner: [null, [Validators.required]],
          bumiputera: [null, [Validators.required]],
          nonBumiputera: [null, [Validators.required]],
          status: [null],
        }),
      }),
      documents: this.fb.group({
        ssm: [[], [Validators.required, this.fileValidator]],
        registered_account_cert: [
          [],
          [Validators.required, this.fileValidator],
        ],
        business_address_info: [[], [Validators.required, this.fileValidator]],
        director_info: [[], [Validators.required, this.fileValidator]],
        shareholder_info: [[], [Validators.required, this.fileValidator]],
        company_act: [[], [Validators.required, this.fileValidator]],
        sst_approval_letter: [[], [Validators.required, this.fileValidator]],
        appointment_letter: [[], [Validators.required, this.fileValidator]],
        status: [null],
      }),
      bankGuarantee: this.fb.group({
        companyName: [null],
        registration_no: [null],
        appointment_letter: [null],
      }),
      acknowledgement: [null],
      confirmation: this.fb.group({
        type: [null],
        dataInfo: this.fb.array([this.createConfirmationData()]),
        documentInfo: this.fb.array([this.createConfirmationDocument()]),
        comment: [null],
      }),
    });
  }

  @Input() roleId: any = localStorage.getItem('user_type'); // 1: Admin, 2: Client, 3: Staff
  @Input() formData: any;
  @Input() verificationForm!: FormGroup;
  @Input() showSebabModal: boolean = false;
  @Input() filterData: any;
  @Input() userId: any;
  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();

  user_type_id: any = localStorage.getItem('user_type');
  application_no: any;

  confirmationType = [
    { value: '1', label: 'Maklumat Data' },
    { value: '2', label: 'Dokumen Sokongan' },
    { value: '3', label: 'Maklumat Data dan Dokumen Sokongan' },
  ];

  step: number = 1;

  commissioningStatus = 1;

  stepsConfig: StepsProperties = {
    // type: 'default',
    currentStep: this.step - 1, // Adjust to 0-based index
    direction: 'horizontal',
    size: 'default',
    labelPlacement: 'vertical',
    data: [
      { label: 'Profil Syarikat' },
      { label: 'Maklumat Pengharah dan Pemegang Syer' },
      { label: 'Klien dan Bajet' },
      { label: 'Kakitangan' },
      { label: 'Dokumen Sokongan' },
      { label: 'Pengesahan' },
    ],
    // stepIcons: ['user', 'solution', 'check'],
    onFinish: () => {
      alert('All steps completed!');
    },
  };

  onStepChange(index: number) {
    console.log('Step changed to', index);
    this.step = index + 1; // Adjust step to match 1-based index
  }

  goToStep(index: number) {
    this.step = index; // Adjust step to match 1-based index
  }

  ngOnInit(): void {
    this.getUserVerificationData();
  }
  fileValidator = (control: AbstractControl): ValidationErrors | null => {
    // The control value is the array of files (NzUploadFile[])
    const fileList: NzUploadFile[] = control.value;

    // 1. File Required Check
    if (!fileList || fileList.length === 0) {
      // If the array is empty, return a custom error key: 'fileRequired'
      return { fileRequired: true };
    }

    // 2. File Size Check (Example: Max 5MB)
    const MAX_FILE_SIZE_MB = 5;
    const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

    for (const file of fileList) {
      // Check file size, if available. 'originFileObj' has the full file size
      const size = file.size || (file.originFileObj as any)?.size;

      if (size && size > MAX_FILE_SIZE_BYTES) {
        // Return a custom error key: 'fileTooLarge'
        return { fileTooLarge: { maxSize: MAX_FILE_SIZE_MB } };
      }
    }

    // 3. Validation Passed
    return null;
  };
  ngOnChanges(changes: SimpleChanges): void {
    this.getUserVerificationData();
  }

  get directorFormArray(): FormArray {
    return this.verificationForm.get('directors') as FormArray;
  }

  // Update the group creation methods with validators
  createDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null, [Validators.required]],
      position: [null, [Validators.required]],
      address: [null, [Validators.required]],
      nationality: [null, [Validators.required]],
      ic_no: [null, [Validators.required]],
      status: ['draft'],
    });
  }

  createManagingDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null, [Validators.required]],
      position: [null, [Validators.required]],
      address: [null, [Validators.required]],
      nationality: [null, [Validators.required]],
      ic_no: [null, [Validators.required]],
      status: [null],
    });
  }

  createSecretaryGroup(): FormGroup {
    return this.fb.group({
      name: [null, [Validators.required]],
      position: [null, [Validators.required]],
      address: [null, [Validators.required]],
      nationality: [null, [Validators.required]],
      ic_no: [null, [Validators.required]],
      status: [null],
    });
  }

  createShareholder(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required]],
      nationality: ['', [Validators.required]],
      total_share: ['', [Validators.required]],
      status: [null],
    });
  }

  createClient(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required]],
      annual_budget: ['', [Validators.required]],
      spent_budget: ['', [Validators.required]],
      status: [null],
    });
  }

  // Add method to check if current step is valid
  isCurrentStepValid(): boolean {
    switch (this.step) {
      case 1:
        return this.verificationForm.get('information')?.valid || false;
      case 2:
        return (
          this.directorFormArray.valid &&
          this.managingDirectorFormArray.valid &&
          this.secretaryFormArray.valid &&
          this.shareholderFormArray.valid
        );
      case 3:
        return this.clientBudgetFormArray.valid;
      case 4:
        return this.verificationForm.get('personnel')?.valid || false;
      case 5:
        const documents = this.verificationForm.get('documents');
        if (documents) {
          // Check all required documents are uploaded
          const requiredDocs = [
            'ssm',
            'registered_account_cert',
            'business_address_info',
            'director_info',
            'shareholder_info',
            'company_act',
            'sst_approval_letter',
            'appointment_letter',
          ];

          const allDocsUploaded = requiredDocs.every(
            (doc) => documents.get(doc)?.value?.length > 0
          );
          return allDocsUploaded && documents.valid;
        }
        return false;
      default:
        return true;
    }
  }

  // Add method to mark current step as touched
  markCurrentStepAsTouched(): void {
    switch (this.step) {
      case 1:
        this.markFormGroupTouched(
          this.verificationForm.get('information') as FormGroup
        );
        break;
      case 2:
        this.markFormArrayTouched(this.directorFormArray);
        this.markFormArrayTouched(this.managingDirectorFormArray);
        this.markFormArrayTouched(this.secretaryFormArray);
        this.markFormArrayTouched(this.shareholderFormArray);
        break;
      case 3:
        this.markFormArrayTouched(this.clientBudgetFormArray);
        break;
      case 4:
        this.markFormGroupTouched(
          this.verificationForm.get('personnel') as FormGroup
        );
        break;
      case 5:
        this.markFormGroupTouched(
          this.verificationForm.get('documents') as FormGroup
        );
        break;
    }
  }

  // Helper method to mark form group as touched
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        this.markFormArrayTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  // Helper method to mark form array as touched
  private markFormArrayTouched(formArray: FormArray): void {
    formArray.controls.forEach((control) => {
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else {
        control.markAsTouched();
      }
    });
  }

  // fileValidator(control: any) {
  // const files = control.value;
  // if (!files || files.length === 0) {
  //   return { required: true };
  // }

  // const file = files[0];
  // if (file) {
  //   // Check file type
  //   const allowedTypes = ['.pdf','.jpg'];
  //   const fileExtension = '.' + file.name.split('.').pop().toLowerCase();

  //   if (!allowedTypes.includes(fileExtension)) {
  //     return { fileType: true };
  //   }

  //   // Check file size (2MB limit)
  //   if (file.size > 2 * 1024 * 1024) {
  //     return { fileSize: true };
  //   }
  // }

  //   return null;
  // }
  addDirector(): void {
    this.directorFormArray.push(this.createDirectorGroup());
  }

  removeDirector(index: number): void {
    this.directorFormArray.removeAt(index);
  }

  get managingDirectorFormArray(): FormArray {
    return this.verificationForm.get('managing_directors') as FormArray;
  }

  // createManagingDirectorGroup(): FormGroup {
  //   return this.fb.group({
  //     name: [null],
  //     position: [null],
  //     address: [null],
  //     nationality: [null],
  //     ic_no: [null],
  //     status: [null],
  //   });
  // }

  addManagingDirector(): void {
    this.managingDirectorFormArray.push(this.createManagingDirectorGroup());
  }

  removeManagingDirector(index: number): void {
    this.managingDirectorFormArray.removeAt(index);
  }

  get secretaryFormArray(): FormArray {
    return this.verificationForm.get('secretaries') as FormArray;
  }

  // createSecretaryGroup(): FormGroup {
  //   return this.fb.group({
  //     name: [null],
  //     position: [null],
  //     address: [null],
  //     nationality: [null],
  //     ic_no: [null],
  //     status: [null],
  //   });
  // }

  addSecretary(): void {
    this.secretaryFormArray.push(this.createSecretaryGroup());
  }

  removeSecretary(index: number): void {
    this.secretaryFormArray.removeAt(index);
  }

  get shareholderFormArray(): FormArray {
    return this.verificationForm.get('shareholders') as FormArray;
  }

  // createShareholder(): FormGroup {
  //   return this.fb.group({
  //     name: [''],
  //     nationality: [''],
  //     total_share: [''],
  //     status: [null],
  //   });
  // }

  addShareholder(): void {
    this.shareholderFormArray.push(this.createShareholder());
  }

  removeShareholder(index: number): void {
    this.shareholderFormArray.removeAt(index);
  }

  get clientBudgetFormArray(): FormArray {
    return this.verificationForm.get('clients') as FormArray;
  }

  // createClient(): FormGroup {
  //   return this.fb.group({
  //     name: [''],
  //     annual_budget: [''],
  //     spent_budget: [''],
  //     status: [null],
  //   });
  // }

  addClient(): void {
    this.clientBudgetFormArray.push(this.createClient());
  }

  removeClient(index: number): void {
    this.clientBudgetFormArray.removeAt(index);
  }

  get selectedType(): string {
    return this.verificationForm.get('confirmation.type')?.value;
  }

  get confirmationDataArray(): FormArray {
    return this.verificationForm.get('confirmation.dataInfo') as FormArray;
  }

  createConfirmationData(): FormGroup {
    return this.fb.group({
      field: [null],
    });
  }

  addConfirmationData(): void {
    this.confirmationDataArray.push(this.createConfirmationData());
  }

  removeConfirmationData(index: number): void {
    this.confirmationDataArray.removeAt(index);
  }

  get confirmationDocumentArray(): FormArray {
    return this.verificationForm.get('confirmation.documentInfo') as FormArray;
  }

  createConfirmationDocument(): FormGroup {
    return this.fb.group({
      field: [null],
    });
  }

  addConfirmationDocument(): void {
    this.confirmationDocumentArray.push(this.createConfirmationDocument());
  }

  removeConfirmationDocument(index: number): void {
    this.confirmationDocumentArray.removeAt(index);
  }

  getUserVerificationData() {
    this.step = 1;
    this.formData = this.commissioning.getCommissioningDummy();
    this.commissioningStatus = parseInt(this.formData.status);
    this.verificationForm.patchValue(this.formData);
  }

  // Update nextStep method to include validation
  nextStep() {
    // Mark current step as touched to show validation errors
    this.markCurrentStepAsTouched();

    // Check if current step is valid
    if (!this.isCurrentStepValid()) {
      //this.message.error('Sila isi semua maklumat yang diperlukan dengan betul sebelum meneruskan.');
      return;
    }

    console.log(this.verificationForm.value);
    this.step++;
  }

  prevStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  onSubmit(role: any) {
    if (role === 'agency') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent:
          '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          const formData = this.convertToFormData(this.verificationForm.value);
          this.commissioning.storeCommission(formData).subscribe({
            next: (res) => {
              console.log(res);
              this.message.success('Permohonan berjaya dihantar.');
              this.router.navigate(['/result/commissioning'], {
                queryParams: { resultType: '1', commissionId: this.userId },
              });
            },
            error: (err) => {
              this.message.error('Permohonan gagal dihantar. Sila cuba lagi.');
            },
          });
          // this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '1', commissionId: this.userId } });
        },
      });
    } else if (role === '1') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent:
          '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], {
            queryParams: { resultType: '10', commissionId: this.userId },
          });
        },
      });
    } else if (role === '3') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent:
          '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], {
            queryParams: { resultType: '14', commissionId: this.userId },
          });
        },
      });
    }
  }

  convertToFormData(formGroupValue: any): FormData {
    const formData = new FormData();
    formData.append('company_id', '1');
    // Handle information object
    if (formGroupValue.information) {
      const allowedFields = [
        'registration_no',
        'mof_start_date',
        'mof_end_date',
        'cp_registration_no',
        'company_established_date',
        'authorized_capital',
        'issued_capital',
        'office_address',
      ];

      allowedFields.forEach((key) => {
        let value = formGroupValue.information[key];

        if (value !== null && value !== undefined) {
          // Convert Date object or date string to yyyy-mm-dd
          if (
            key === 'mof_start_date' ||
            key === 'mof_end_date' ||
            key === 'company_established_date'
          ) {
            const date = new Date(value);
            if (!isNaN(date.getTime())) {
              // format: yyyy-mm-dd
              const formatted = date.toISOString().split('T')[0];
              value = formatted;
            }
          }

          formData.append(`data[information][${key}]`, value);
        }
      });
    }

    // Handle arrays (directors, managing_directors, secretaries, shareholders, clients)
    const arrayFields = [
      'directors',
      'managing_directors',
      'secretaries',
      'shareholders',
      'clients',
    ];

    arrayFields.forEach((fieldName) => {
      if (
        formGroupValue[fieldName] &&
        Array.isArray(formGroupValue[fieldName])
      ) {
        formGroupValue[fieldName].forEach((item: any, index: number) => {
          Object.keys(item).forEach((key) => {
            const value = item[key];
            if (value !== null && value !== undefined) {
              // For arrays, we can use index-based approach or direct field approach
              // Based on your curl example, it seems like direct field approach is used
              formData.append(`data[${fieldName}][${key}]`, value);
            }
          });
        });
        formData.append(`data[${fieldName}][status]`, 'complete');
      }
    });

    // Handle personnel object (special case - needs to be converted to array format)
    if (formGroupValue.personnel) {
      let personnelIndex = 0;
      Object.keys(formGroupValue.personnel).forEach((category) => {
        const categoryData = formGroupValue.personnel[category];
        if (categoryData && typeof categoryData === 'object') {
          Object.keys(categoryData).forEach((key) => {
            const value = categoryData[key];
            if (value !== null && value !== undefined) {
              // Map the key names to match your curl example
              const mappedKey =
                key === 'nonBumiputera' ? 'non_bumiputera' : key;
              formData.append(
                `data[personnel][${category}][${mappedKey}]`,
                value.toString()
              );
            }
          });
          personnelIndex++;
        }
        formData.append(`data[personnel][${category}]['status]`, 'complete');
      });
    }

    // Handle documents (file uploads)
    if (formGroupValue.documents) {
      Object.keys(formGroupValue.documents).forEach((key) => {
        const value = formGroupValue.documents[key];

        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            // Handle file arrays
            value.forEach((fileItem, i) => {
              // Try to extract the actual file from different possible structures
              let file = null;

              if (fileItem instanceof File) {
                file = fileItem;
              } else if (fileItem && fileItem.originFileObj) {
                file = fileItem.originFileObj;
              } else if (fileItem && fileItem.file) {
                file = fileItem.file;
              } else if (
                fileItem &&
                typeof fileItem === 'object' &&
                fileItem.constructor === File
              ) {
                file = fileItem;
              }

              if (file instanceof File) {
                // For arrays, you might want to use indexed approach or the same key
                formData.append(`data[documents][${key}]`, file, file.name);
              } else {
                console.warn(`Invalid file object for ${key}[${i}]:`, fileItem);
              }
            });
          } else if (value instanceof File) {
            // Handle single file
            formData.append(`data[documents][${key}]`, value, value.name);
          } else if (value && typeof value === 'object') {
            // Handle object that might contain a file
            let file = null;

            if (value.originFileObj) {
              file = value.originFileObj;
            } else if (value.file) {
              file = value.file;
            }

            if (file instanceof File) {
              formData.append(`data[documents][${key}]`, file, file.name);
            } else {
              console.warn(`Invalid file object for ${key}:`, value);
            }
          } else {
            console.warn(`Unsupported document type for ${key}:`, value);
          }
        }
      });
    }

    // Handle confirmation object
    if (formGroupValue.confirmation) {
      Object.keys(formGroupValue.confirmation).forEach((key) => {
        const value = formGroupValue.confirmation[key];
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach((item: any, index: number) => {
              if (typeof item === 'object') {
                Object.keys(item).forEach((subKey) => {
                  const subValue = item[subKey];
                  if (subValue !== null && subValue !== undefined) {
                    formData.append(
                      `data[confirmation][${key}][${index}][${subKey}]`,
                      subValue
                    );
                  }
                });
              }
            });
          } else {
            formData.append(`data[confirmation][${key}]`, value);
          }
        }
      });
    }

    return formData;
  }

  saveDraft() {
    // Mark current step as touched to show validation errors
    this.markCurrentStepAsTouched();

    // For draft, we can be more lenient - just warn but still allow save
    if (!this.isCurrentStepValid()) {
      return;
    } else {
      this.proceedWithSaveDraft();
    }
  }
  private proceedWithSaveDraft() {
    let formGroupValue = this.verificationForm.value;
    const formData = new FormData();

    // ... existing saveDraft logic ...

    this.commissioning.storeCommission(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.message.success('Permohonan disimpan sebagai draf.');
        this.router.navigate(['/result/commissioning'], {
          queryParams: { resultType: '1', commissionId: this.userId },
        });
      },
      error: (err) => {
        this.message.error('Permohonan gagal disimpan. Sila cuba lagi.');
      },
    });
  }
  getValidationError(controlPath: string[]): string {
    const control = this.verificationForm.get(controlPath);
    if (control && control.errors && control.touched) {
      const errors = control.errors;
      const firstErrorKey = Object.keys(errors)[0];

      // Navigate through validationMessages object to get the right message
      let messages: any = this.validationMessages;
      for (const key of controlPath) {
        messages = messages[key];
        if (!messages) break;
      }

      return messages && messages[firstErrorKey]
        ? messages[firstErrorKey]
        : 'Ralat pengesahan';
    }
    return '';
  }

  getValidationError2(path: string[]): string {
    const control = this.verificationForm.get(path);
    const messages = this.validationMessages2[path[0]]?.[path[1]];
    if (control && control.errors && messages) {
      const errorKey = Object.keys(control.errors)[0];
      let message = messages[errorKey];

      // Check for the 'fileTooLarge' error key and substitute the max size
      if (errorKey === 'fileTooLarge' && control.errors[errorKey].maxSize) {
        const maxSize = control.errors[errorKey].maxSize;
        message = message.replace('{{ maxSize }}', maxSize);
      }

      return message;
    }
    return '';
  }

  reject() {
    this.step = 7;
  }

  confirm() {
    this.modal.confirm({
      nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
      nzContent:
        '<b>Adakah anda pasti semua maklumat Permohonan Pentauliahan Baharu lengkap?</b>',
      nzOkText: 'Ya',
      nzCancelText: 'Tidak',
      nzOnOk: () => {
        this.router.navigate(['/result/commissioning'], {
          queryParams: { resultType: '14', commissionId: this.userId },
        });
      },
    });
  }

  handleAttachment(action: 'preview' | 'download', field: string) {
    const file = this.formData.bankGuarantee.appointment_letter[field];
    if (!file) return;

    // Get file extension
    const fileExtension = file.split('.').pop()?.toLowerCase();

    // Build file URL
    const url =
      action === 'preview'
        ? `/api/attachments/preview/${file}`
        : `/api/attachments/download/${file}`;

    if (action === 'preview') {
      if (fileExtension === 'pdf') {
        // Open PDF in modal using FilePreviewComponent
        this.modal.create({
          nzTitle: 'Preview PDF',
          nzContent: FilePreviewComponent,
          nzData: {
            fileUrl: url,
          },
          nzWidth: '80vw',
        });
      } else if (
        ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(
          fileExtension || ''
        )
      ) {
        // Use NzImageService for image preview
        this.image.preview([{ src: url }]);
      } else {
        // For other file types, fallback to download
        window.open(url, '_blank');
      }
    } else {
      // Download
      // Download
      let fileName = 'Test Report.pdf';

      let docDefinition = {
        content: [
          { text: 'Invoice', style: 'header' },
          { text: `Date: ${new Date().toLocaleDateString()}` },
          { text: ' ' },
          {
            table: {
              headerRows: 1,
              widths: ['*', '*', '*'],
              body: [
                // Table header row
                ['Product', 'Quantity', 'Price'],
                // Table data rows
                ['Test 1', '1', 'RM 1.00'],
                ['Test 2', '10', 'RM 2.00'],
                ['Test 3', '100', 'RM 3.00'],
              ],
            },
          },
          { text: ' ' },
          { text: `Total: RM 6.00`, bold: true },
        ],
        styles: {
          header: { fontSize: 18, bold: true },
        },
      };

      this.downloadReport.downloadPdf(docDefinition, fileName);
    }
  }

  handleSebabCancel() {
    this.showSebabModal = false;
  }

  handleSebabSubmit() {
    // Handle rejection logic here, e.g. submit the form or call an API
    this.onSubmit('reject'); // or your custom reject logic
  }

  uploadChange(info: NzUploadChangeParam, controlName: string) {
    let fileList: NzUploadFile[] = [...info.fileList];

    // Keep only one file if needed
    if (fileList.length > 1) {
      fileList = fileList.slice(-1);
    }

    this.verificationForm.get(['documents', controlName])?.setValue(fileList);
  }
  getFileName(controlName: string): string | null {
    const files = this.verificationForm.get(['documents', controlName])
      ?.value as NzUploadFile[];
    console.log('getFileName files:', files[0].name);
    return files && files.length ? files[0].name : null;
  }
}
