import { CommonModule, DatePipe } from '@angular/common';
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
import { FormsModule } from '@angular/forms';
import { NzDescriptionsModule, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzOptionComponent, NzSelectComponent, NzSelectModule } from 'ng-zorro-antd/select';
import { NzUploadComponent } from "ng-zorro-antd/upload";
import {
  NzUploadChangeParam,
  NzUploadFile,
  NzUploadModule,
} from 'ng-zorro-antd/upload';

@Component({
  selector: 'commissioning-bank-guarantee',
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
    StepsComponent,
    NzDatePickerModule,
    FormsModule,
    NzDescriptionsModule,
    NzDescriptionsItemComponent,
    NzRadioModule,
    NzSelectModule,
    NzUploadComponent
],
  templateUrl: './bank-guarantee.component.html',
  styleUrl: './bank-guarantee.component.scss',
})
export class BankGuaranteeComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private commissioning: CommissioningApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute,
    private downloadReport: DownloadReportService,
    public datePipe :DatePipe
  ) {}

  @Input() roleId: any = localStorage.getItem('user_type'); // 1: Admin, 2: Client, 3: Staff
  @Input() formData: any;
  @Input() verificationForm!: FormGroup;
  @Input() filterData: any;
  @Input() userId: any;
  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();

  step: number = 1;

  stepsConfig: StepsProperties = {
    currentStep: this.step - 1, // Adjust to 0-based index
    direction: 'horizontal',
    size: 'default',
    labelPlacement: 'vertical',
    data: [
      { label: 'Maklumat Jaminan Bank' },
      { label: 'Dokumen Sokongan' },
      { label: 'Pengesahan' },
    ],
  };

  confirmationType = [
    { value: '1', label: 'Maklumat Data' },
    { value: '2', label: 'Dokumen Sokongan' },
    { value: '3', label: 'Maklumat Data dan Dokumen Sokongan' }
  ];

  onStepChange(index: number) {
    console.log('Step changed to', index);
    this.step = index + 1; // Adjust step to match 1-based index
  }

  ngOnInit(): void {
    this.route.url.subscribe(url => {
      console.log('Current route:', url);
    });
    this.verificationForm = this.fb.group({
      bankGuarantee: this.fb.group({
        bank_name: [null],
        reference_no: [null],
        amount: [null],
        issued_date: [null],
        initial_date: [null],
        deadline_date: [null],
        expiry_date: [null],
        companyName: [null],
        registrationNo: [null],
        appointmentLetter: [null],
      }),
      documents: this.fb.group({
        guarantee_doc: [[]],
        stamp_certificate :[[]]
       
      }),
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
    this.step = 1;
    this.formData = this.commissioning.getCommissioningDummy();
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

onSubmit(type: any) {
  if (type || type === 0) {
    this.modal.confirm({
      nzTitle: '<i>Adakah anda pasti?</i>',
      nzContent: '<b>Adakah anda pasti ingin menghantar Maklumat Jaminan Bank?</b>',
      nzOnOk: () => {
        console.log('Modal OK clicked, type:', type);
        let resultType = '';
        if (type === 2) {
          resultType = '5'; // Maklumat Jaminan Bank dihantar untuk semakan
        } else if (type === 6) {
          resultType = '7'; // Permohonan diluluskan
        }
        console.log('Navigating with resultType:', resultType, 'commissionId:', this.formData?.commissionId || null);
        this.router.navigate(['/result/commissioning'], {
          queryParams: { resultType, commissionId: this.formData?.commissionId || null },
        }).then(success => {
          console.log('Navigation success:', success);
        }).catch(err => {
          console.error('Navigation error:', err);
        });
      },
    });
  } else {
    let rejectionReason = '';
    this.modal.confirm({
      nzTitle: '<i>Tolak Pendaftaran Pengguna</i>',
      nzContent: `
        <b>Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.</b>
        <textarea nz-input id="rejectionReason" placeholder="Masukkan sebab tolakan (jika ada)" rows="4" style="width: 100%; margin-top: 10px;"></textarea>
      `,
      nzOnOk: () => {
        const textarea = document.getElementById('rejectionReason') as HTMLTextAreaElement;
        rejectionReason = textarea ? textarea.value : '';
        console.log('Rejection modal OK clicked, reason:', rejectionReason);
        this.router.navigate(['/result/commissioning'], {
          queryParams: {
            resultType: '6',
            commissionId: this.formData?.commissionId || null,
            rejectionReason: rejectionReason || null,
          },
        }).then(success => {
          console.log('Navigation success:', success);
          // Optionally, save rejection reason to the server
          // this.commissioning.saveRejectionReason(this.formData.commissionId, rejectionReason);
        }).catch(err => {
          console.error('Navigation error:', err);
        });
      },
    });
  }
}

  handleAttachment(action: 'preview' | 'download', field: string) {
    const file = this.formData.bankGuarantee.appointmentLetter[field];
    if (!file) return;

    const fileExtension = file.split('.').pop()?.toLowerCase();
    const url =
      action === 'preview'
        ? `/api/attachments/preview/${file}`
        : `/api/attachments/download/${file}`;

    if (action === 'preview') {
      if (fileExtension === 'pdf') {
        this.modal.create({
          nzTitle: 'Preview PDF',
          nzContent: FilePreviewComponent,
          nzData: { fileUrl: url },
          nzWidth: '80vw',
        });
      } else if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(fileExtension || '')) {
        this.image.preview([{ src: url }]);
      } else {
        window.open(url, '_blank');
      }
    } else {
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
                ['Product', 'Quantity', 'Price'],
                ['Test 1', '1', 'RM 1.00'],
                ['Test 2', '10', 'RM 2.00'],
                ['Test 3', '100', 'RM 3.00'],
              ],
            },
          },
          { text: ' ' },
          { text: `Total: RM 6.00`, bold: true },
        ],
        styles: { header: { fontSize: 18, bold: true } },
      };
      this.downloadReport.downloadPdf(docDefinition, fileName);
    }
  }


  reject(){
    this.step = 4
  }

  confirm() {
      this.modal.confirm({
        nzTitle: '<i>Adakah anda pasti?</i>',
        nzContent: '<b>Adakah anda pasti Jaminan Bank adalah Disahkan?</b>',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14', commissionId: this.userId } });
        },
      });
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
