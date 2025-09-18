import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FilePreviewComponent } from '../../../../../../components/file-preview/file-preview.component';
import { AdvertisingApiService } from '../../../../../../services/advertisingApi/advertising-api.service';
import { DownloadReportService } from '../../../../../../services/downloadReport/download-report.service';
import { StepsComponent, StepsProperties } from '../../../../../../components/steps/steps.component';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { FormsModule } from '@angular/forms';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDescriptionsModule, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';

@Component({
  selector: 'billboard-application-form',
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
    NzSelectModule,
    NzDividerModule,
    NzGridModule,
    NzImageModule,
    NzDescriptionsModule,
    NzDescriptionsItemComponent,
    NzRadioModule,
    FormsModule,
    NzDatePickerModule,
  ],
  templateUrl: './billboard-application-form.component.html',
  styleUrl: './billboard-application-form.component.scss',
})
export class BillboardApplicationFormComponent {
  constructor(
    private fb: FormBuilder,
    private advertising: AdvertisingApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private downloadReport: DownloadReportService
  ) { }

  @Input() advertisingId!: string;
  @Input() roleId: any = localStorage.getItem('user_role');
  @Input() config!: StepsProperties;
  @Input() currentStep!: number;
  @Output() stepChange = new EventEmitter<number>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();

  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();

  verificationForm!: FormGroup;
  formData: any = {};
  showSebabModal = false;

  jenisIklanOptions = [
    { value: 'tv', label: 'Temubual' },
    { value: 'rerayap', label: 'Rerayap' },
    { value: 'videoKlip', label: 'Video Klip' },
    { value: 'liveRead', label: 'Live Read Promo' },
    { value: 'jingles', label: 'Jingles' },
    { value: 'others', label: 'Lain-lain (Nyatakan)' }
  ];

  jenisBahasaOptions = [
    { value: 'bahasa', label: 'Bahasa Melayu' },
    { value: 'english', label: 'Bahasa Inggeris' },
    { value: 'chinese', label: 'Cina' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'others', label: 'Lain-lain (Nyatakan)' },
  ];

  kategoriIklanOptions = [
    { value: 'tempatan', label: 'Tempatan' },
    { value: 'kakianAsing', label: 'Kakian Asing' }
  ];

  ngOnInit(): void {
    console.log(this.roleId);
    this.verificationForm = this.fb.group({
      id: [null],
      clientName: [null, Validators.required],
      applicantName: [null, Validators.required],
      applicantPhone: [null, Validators.required],
      applicantEmail: [null, [Validators.required, Validators.email]],
      applicationDate: [null, Validators.required],
      adsPlatformId: [null],
      adsPlatformDesc: [null],
      adsTitle: [null, Validators.required],
      adsSubTitle: [null],
      adsCategoryId: [null],
      adsCategoryDesc: [null, Validators.required],
      adsTypeId: [null],
      adsTypeDesc: [null, Validators.required],
      languageId: [null],
      languageDesc: [null, Validators.required],
      duration: [null, Validators.required],
      broadcastDate: [null, Validators.required],
      stationId: [null],
      stationDesc: [null, Validators.required],
      statusId: [null],
      statusDesc: [null],
      adsDocument: this.fb.group({
        name: [null],
        size: [null],
        type: [null],
        url: [null],
      }),
      adsMaterial: this.fb.group({
        name: [null],
        size: [null],
        type: [null],
        url: [null],
      }),
      supportingDocument: this.fb.group({
        finas: [null],
        lpf: [null],
        kkliu: [null],
        jakim: [null],
        notmal: [null],
        mqa: [null],
        foodQC: [null],
        laborAct: [null],
        cpr: [null],
        dbp: [null],
        lrmp: [null],
        others: [null],
      }),
    });

    this.getAdvertisingVerification();
  }

  getAdvertisingVerification() {
    this.formData = this.advertising.getAdvertisingDetailsDummy();
    this.verificationForm.patchValue(this.formData.content[0]);
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.verificationForm.patchValue({ dokumen: file });
    }
  }

  onSubmit(type: any) {
    if (type || type === 0) {
      this.modal.confirm({
        nzTitle: '<i>Sahkan pendaftaran pengguna?</i>',
        nzContent: '<b>Tindakan ini tidak boleh diubah!</b>',
        nzOnOk: () => {
          this.stepChange.emit(type);
        },
      });
    } else {
      this.modal.confirm({
        nzTitle: '<i>Tolak pendaftaran pengguna?</i>',
        nzContent:
          '<b>Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.</b>',
        nzOnOk: () => {
          this.showSebabModal = false;
        },
      });
    }
  }

  selectedFileName: string = '';

onFileSelected(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.selectedFileName = input.files[0].name;
    // if you need the file later:
    // const file = input.files[0];
  }
}

  

  handleAttachment(action: 'preview' | 'download', field: string) {
    const file = this.formData.bankGuarantee?.appointmentLetter?.[field];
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
          nzData: {
            fileUrl: url,
          },
          nzWidth: '80vw',
        });
      } else if (
        ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(fileExtension || '')
      ) {
        this.image.preview([{ src: url }]);
      } else {
        window.open(url, '_blank');
      }
    } else {
      const fileName = 'Test Report.pdf';
      const docDefinition = {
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
        styles: {
          header: { fontSize: 18, bold: true },
        },
      };

      this.downloadReport.downloadPdf(docDefinition, fileName);
    }
  }

  
  
}