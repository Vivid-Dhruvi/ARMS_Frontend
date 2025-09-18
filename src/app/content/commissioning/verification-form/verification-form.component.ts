import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
import { NzDescriptionsItemComponent, NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzUploadChangeParam, NzUploadModule } from 'ng-zorro-antd/upload';
import { NzRadioComponent, NzRadioModule } from 'ng-zorro-antd/radio';
import { NzOptionComponent, NzSelectComponent, NzSelectModule } from 'ng-zorro-antd/select';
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
  ) { }

  @Input() roleId: any = localStorage.getItem('user_role'); // 1: Admin, 2: Client, 3: Staff
  @Input() formData: any;
  @Input() verificationForm!: FormGroup;
  @Input() showSebabModal: boolean = false;
  @Input() filterData: any;
  @Input() userId: any;
  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();

  user_type_id: any = localStorage.getItem('user_type')

  confirmationType = [
    { value: '1', label: 'Maklumat Data' },
    { value: '2', label: 'Dokumen Sokongan' },
    { value: '3', label: 'Maklumat Data dan Dokumen Sokongan' }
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
    this.verificationForm = this.fb.group({
      companyProfile: this.fb.group({
        user_type_id: [null],
        companyName: [null],
        ssmNo: [null],
        picName: [null],
        email: [null],
        phoneNumber: [null],
        businessEndDate: [null],
        registrationNo: [null],
        mofStartDate: [],
        mofEndDate: [],
        companyEstablishedDate: [null],
      }),
      director: this.fb.array([
        this.createDirectorGroup(),
      ]),
      managingDirector: this.fb.array([
        this.createManagingDirectorGroup(),
      ]),
      secretary: this.fb.array([
        this.createSecretaryGroup(),
      ]),
      shareholder: this.fb.array([
        this.createShareholder(),
      ]),
      clientBudget: this.fb.array([
        this.createClient(),
      ]),
      personnel: this.fb.group({
        management: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
        }),
        executive: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
        }),
        jrExecutive: this.fb.group({
          citizen: [null],
          foreigner: [null],
          bumiputera: [null],
          nonBumiputera: [null],
        }),
        clerical: this.fb.group({
          citizen: [null],
          foreigner: [null],
        }),
        lowStaff: this.fb.group({
          citizen: [null],
          foreigner: [null],
        }),
      }),
      documents: this.fb.group({
        ssm: [null],
        registeredAccountCert: [null],
        businessAddressInfo: [null],
        directorInfo: [null],
        shareholderInfo: [null],
        companyAct: [null],
        sstApprovalLetter: [null],
        appointmentLetter: [null],
      }),
      bankGuarantee: this.fb.group({
        companyName: [null],
        registrationNo: [null],
        appointmentLetter: [null],
      }),
      acknowledgement: [null],
      confirmation: this.fb.group({
        type: [null],
        dataInfo:  this.fb.array([
          this.createConfirmationData(),
        ]),
        documentInfo:  this.fb.array([
          this.createConfirmationDocument(),
        ]),
        comment: [null],
      })
    });

    this.getUserVerificationData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.getUserVerificationData();
  }


  get directorFormArray(): FormArray {
    return this.verificationForm.get('director') as FormArray;
  }

  createDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      directorAddress: [null],
      nationality: [null],
      icNo: [null],
    });
  }

  addDirector(): void {
    this.directorFormArray.push(this.createDirectorGroup());
  }

  removeDirector(index: number): void {
    this.directorFormArray.removeAt(index);
  }

  get managingDirectorFormArray(): FormArray {
    return this.verificationForm.get('managingDirector') as FormArray;
  }

  createManagingDirectorGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      directorAddress: [null],
      nationality: [null],
      icNo: [null],
    });
  }

  addManagingDirector(): void {
    this.managingDirectorFormArray.push(this.createManagingDirectorGroup());
  }

  removeManagingDirector(index: number): void {
    this.managingDirectorFormArray.removeAt(index);
  }

  get secretaryFormArray(): FormArray {
    return this.verificationForm.get('director') as FormArray;
  }

  createSecretaryGroup(): FormGroup {
    return this.fb.group({
      name: [null],
      position: [null],
      directorAddress: [null],
      nationality: [null],
      icNo: [null],
    });
  }

  addSecretary(): void {
    this.secretaryFormArray.push(this.createSecretaryGroup());
  }

  removeSecretary(index: number): void {
    this.secretaryFormArray.removeAt(index);
  }

  get shareholderFormArray(): FormArray {
    return this.verificationForm.get('shareholder') as FormArray;
  }

  createShareholder(): FormGroup {
    return this.fb.group({
      name: [''],
      nationality: [''],
      totalShare: [''],
    });
  }

  addShareholder(): void {
    this.shareholderFormArray.push(this.createShareholder());
  }

  removeShareholder(index: number): void {
    this.shareholderFormArray.removeAt(index);
  }

  get clientBudgetFormArray(): FormArray {
    return this.verificationForm.get('clientBudget') as FormArray;
  }

  createClient(): FormGroup {
    return this.fb.group({
      name: [''],
      annualBudget: [''],
      spentBudget: [''],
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
      field: [null]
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
      field: [null]
    });
  }

  addConfirmationDocument(): void {
    this.confirmationDocumentArray.push(this.createConfirmationDocument());
  }

  removeConfirmationDocument(index: number): void {
    this.confirmationDocumentArray.removeAt(index);
  }


  getUserVerificationData() {
    // this.filterData.filters = {
    //   id: [this.userId],
    // };

    // this.users.getUsers(this.filterData).subscribe((response: any) => {

    //   let data = response.content[0];
    //   this.formData = {
    //     jenisPengguna: data.user_type_name ?? '',
    //     namaSyarikat: data.company_name ?? '',
    //     namaKementerian: data.department_name ?? '',
    //     nama: data.name ?? '',
    //     noTelefon: data.phone_no ?? '',
    //     emel: data.email ?? '',
    //     noSSM: data.ssm_no ?? '',
    //     noPTJ: data.ptj_no ?? '',
    //     noKadPengenalan: data.ic_number ?? '',
    //     namaPIC: data.pic?.name ?? '',
    //     noKadPengenalanPIC: data.pic?.ic_number ?? '',
    //     emelPIC: data.pic?.email ?? '',
    //     noTelefonPIC: data.pic?.phone_no ?? '',
    //     dokumenSokongan: {
    //       noPendaftaranSyarikat: data.ssm_file ?? '',
    //       dataIndukPTJ: data.ptj_file ?? '',
    //       noKadPengenalanDokumen: data.ic_file ?? '',
    //     },
    //     sebab: data.remarks ?? '',
    //   };
    // });

    this.step = 1;
    this.formData = this.commissioning.getCommissioningDummy();
    this.commissioningStatus = parseInt(this.formData.status);
    this.verificationForm.patchValue(this.formData);
  }

  nextStep() {
    this.step++;
  }

  prevStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  onSubmit(role: any) {
    if (role === '2') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent: '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '1', commissionId: this.userId } });
        },
      });
    } else if (role === '1') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent: '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '10', commissionId: this.userId } });
        },
      });
    } else if (role === '3') {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent: '<b>Adakah anda pasti ingin menghantar Permohonan Pentauliahan Baharu?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14', commissionId: this.userId } });
        },
      });
    }
  }

  saveDraft() {
    console.log("Save Draft", this.verificationForm.value);
    this.message.success('Permohonan disimpan.');
  }

  reject(){
    this.step = 7
  }

  confirm() {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent: '<b>Adakah anda pasti semua maklumat Permohonan Pentauliahan Baharu lengkap?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14', commissionId: this.userId } });
        },
      });
  }

  handleAttachment(action: 'preview' | 'download', field: string) {
    const file = this.formData.bankGuarantee.appointmentLetter[field];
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

  uploadChange(event: NzUploadChangeParam, controlName: string): void {
    if (event.type === 'success' || event.type === 'removed') {
      const fileList = event.fileList;
      this.verificationForm.get(controlName)?.setValue(fileList[0]);

      console.log("uploadChange fileList:",fileList[0], `this.verificationForm.get:${controlName}`,this.verificationForm.get(controlName)?.value);
    }
  }
}
