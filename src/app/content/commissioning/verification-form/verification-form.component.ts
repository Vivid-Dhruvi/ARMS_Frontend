import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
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
        registration_no: [null],
        mof_start_date: [],
        mof_end_date: [],
        company_established_date: [null],
        cp_registration_no: [null],
        authorized_capital: [null],
        issued_capital: [null],
        office_address: [null],
        status: [null],
      }),
      directors: this.fb.array([this.createDirectorGroup()]),
      managing_directors: this.fb.array([this.createManagingDirectorGroup()]),
      secretaries: this.fb.array([this.createSecretaryGroup()]),
      shareholders: this.fb.array([this.createShareholder()]),
      clients: this.fb.array([this.createClient()]),
      personnel: this.fb.group({
        management: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
          status: [null],
        }),
        executive: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
          status: [null],
        }),
        jr_executive: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
          status: [null],
        }),
        clerical: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
          status: [null],
        }),
        low_staff: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
          status: [null],
        }),
      }),
      documents: this.fb.group({
        ssm: [[]],
        registered_account_cert: [[]],
        business_address_info: [[]],
        director_info: [[]],
        shareholder_info: [[]],
        company_act: [[]],
        sst_approval_letter: [[]],
        appointment_letter: [[]],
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

  ngOnChanges(changes: SimpleChanges): void {
    this.getUserVerificationData();
  }

  get directorFormArray(): FormArray {
    return this.verificationForm.get('directors') as FormArray;
  }

  createDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      address: [null],
      nationality: [null],
      ic_no: [null],
      status: ['draft'],
    });
  }

  addDirector(): void {
    this.directorFormArray.push(this.createDirectorGroup());
  }

  removeDirector(index: number): void {
    this.directorFormArray.removeAt(index);
  }

  get managingDirectorFormArray(): FormArray {
    return this.verificationForm.get('managing_directors') as FormArray;
  }

  createManagingDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      address: [null],
      nationality: [null],
      ic_no: [null],
      status: [null],
    });
  }

  addManagingDirector(): void {
    this.managingDirectorFormArray.push(this.createManagingDirectorGroup());
  }

  removeManagingDirector(index: number): void {
    this.managingDirectorFormArray.removeAt(index);
  }

  get secretaryFormArray(): FormArray {
    return this.verificationForm.get('directors') as FormArray;
  }

  createSecretaryGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      address: [null],
      nationality: [null],
      ic_no: [null],
      status: [null],
    });
  }

  addSecretary(): void {
    this.secretaryFormArray.push(this.createSecretaryGroup());
  }

  removeSecretary(index: number): void {
    this.secretaryFormArray.removeAt(index);
  }

  get shareholderFormArray(): FormArray {
    return this.verificationForm.get('shareholders') as FormArray;
  }

  createShareholder(): FormGroup {
    return this.fb.group({
      name: [''],
      nationality: [''],
      total_share: [''],
      status: [null],
    });
  }

  addShareholder(): void {
    this.shareholderFormArray.push(this.createShareholder());
  }

  removeShareholder(index: number): void {
    this.shareholderFormArray.removeAt(index);
  }

  get clientBudgetFormArray(): FormArray {
    return this.verificationForm.get('clients') as FormArray;
  }

  createClient(): FormGroup {
    return this.fb.group({
      name: [''],
      annual_budget: [''],
      spent_budget: [''],
      status: [null],
    });
  }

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

  nextStep() {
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
    let formGroupValue = this.verificationForm.value;
    const formData = new FormData();
    if (this.step == 1) {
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
    } else if (this.step == 2) {
      const arrayFields = [
        'directors',
        'managing_directors',
        'secretaries',
        'shareholders',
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
          formData.append(`data[${fieldName}][status]`, 'draft');
        }
      });
    } else if (this.step == 3) {
      const arrayFields = ['clients'];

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
          formData.append(`data[${fieldName}][status]`, 'draft');
        }
      });
    } else if (this.step == 4) {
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
          formData.append(`data[personnel][${category}][status]`, 'draft');
        });
      }
    }
    this.commissioning.storeCommission(formData).subscribe({
      next: (res) => {
        console.log(res);

        this.message.success('Permohonan disimpan.');
        this.router.navigate(['/result/commissioning'], {
          queryParams: { resultType: '1', commissionId: this.userId },
        });
      },
      error: (err) => {
        this.message.error('Permohonan gagal dihantar. Sila cuba lagi.');
      },
    });

    this.message.success('Permohonan disimpan.');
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
