import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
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
export class BillboardApplicationFormComponent implements OnChanges {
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
  @Input() formData: any = {};
  @Input() savedFormData: any = {};
  @Output() stepChange = new EventEmitter<number>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() formSubmit = new EventEmitter<any>();

  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();

  verificationForm!: FormGroup;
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
      adsCategoryDesc: [null],
      adsTypeId: [null],
      adsTypeDesc: [null],
      languageId: [null],
      languageDesc: [null],
      duration: [null],
      broadcastDate: [null],
      stationId: [null],
      stationDesc: [null],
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
    
    // Load saved script file
    this.loadScriptFileFromLocalStorage();
    
    // Load saved form data if available
    if (this.savedFormData && Object.keys(this.savedFormData).length > 0) {
      this.verificationForm.patchValue(this.savedFormData);
      console.log('Restored saved form data:', this.savedFormData);
    }
    
    // Auto-save form data on changes
    this.verificationForm.valueChanges.subscribe(value => {
      this.autoSaveFormData(value);
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    // Handle formData input changes (for viewing existing applications)
    if (changes['formData'] && this.formData && Object.keys(this.formData).length > 0) {
      console.log('🔄 Application form received formData:', this.formData);
      
      // Populate form with the provided data
      this.verificationForm.patchValue(this.formData);
      
      // Handle script document if present
      if (this.formData.scriptDocument) {
        this.selectedFileName = this.formData.scriptDocument.name;
        this.verificationForm.patchValue({
          adsDocument: this.formData.scriptDocument
        });
        console.log('✅ Loaded script document:', this.formData.scriptDocument);
      }
      
      console.log('✅ Application form populated with real data');
    }
  }

  getAdvertisingVerification() {
    // First try to load saved data
    this.loadFormDataFromLocalStorage();
    
    // If no saved data, use dummy data as fallback
    const currentFormValue = this.verificationForm.value;
    const hasData = Object.values(currentFormValue).some(value => value !== null && value !== '');
    
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.verificationForm.patchValue({ dokumen: file });
    }
  }
  
  // Handle script file upload in application form
  onScriptFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
      this.selectedScriptFile = file; // Store the actual file
      
      // Save script file info to form and localStorage
      this.verificationForm.patchValue({
        adsDocument: {
          name: file.name,
          size: file.size.toString(),
          type: file.type,
          url: ''
        }
      });
      
      // Save to localStorage for persistence
      this.saveScriptFileToLocalStorage(file);
    }
  }
  
  // Save script file information to localStorage
  saveScriptFileToLocalStorage(file: File) {
    const fileInfo = {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      timestamp: new Date().getTime()
    };
    
    localStorage.setItem('billboard_script_file', JSON.stringify(fileInfo));
    console.log('Script file info saved:', fileInfo);
  }
  
  // Load script file information from localStorage
  loadScriptFileFromLocalStorage() {
    const savedFile = localStorage.getItem('billboard_script_file');
    
    if (savedFile) {
      try {
        const fileInfo = JSON.parse(savedFile);
        
        // Check if data is not too old (24 hours)
        const currentTime = new Date().getTime();
        const dataAge = currentTime - fileInfo.timestamp;
        const maxAge = 24 * 60 * 60 * 1000;
        
        if (dataAge < maxAge) {
          this.selectedFileName = fileInfo.name;
          
          this.verificationForm.patchValue({
            adsDocument: {
              name: fileInfo.name,
              size: fileInfo.size.toString(),
              type: fileInfo.type,
              url: ''
            }
          });
          
          console.log('Loaded script file info:', fileInfo);
        } else {
          localStorage.removeItem('billboard_script_file');
        }
      } catch (error) {
        console.error('Error loading script file info:', error);
        localStorage.removeItem('billboard_script_file');
      }
    }
  }

  onNextStep() {
    const formData = this.verificationForm.value;
    
    console.log('Application form submitting data:', formData);
    
    // Save current form data before proceeding
    this.saveFormDataToLocalStorage(formData);
    
    // Check for critical required fields
    const criticalFields = ['clientName', 'applicantName', 'applicantPhone', 'applicantEmail'];
    const missingCriticalFields = criticalFields.filter(field => !formData[field]);
    
    if (missingCriticalFields.length > 0) {
      this.modal.error({
        nzTitle: 'Ralat',
        nzContent: `Sila isi medan yang diperlukan: ${missingCriticalFields.join(', ')}`,
      });
      return;
    }
    
    // Include script file in the form data
    const enhancedFormData = {
      ...formData,
      selectedScriptFile: this.selectedScriptFile,
      scriptDocument: formData.adsDocument
    };
    
    // Allow submission even if some optional fields are missing
    this.formSubmit.emit(enhancedFormData);
  }
  
  // Auto-save form data to localStorage
  autoSaveFormData(formData: any) {
    if (formData && Object.keys(formData).length > 0) {
      this.saveFormDataToLocalStorage(formData);
    }
  }
  
  // Save form data to localStorage
  saveFormDataToLocalStorage(formData: any) {
    const dataToSave = {
      ...formData,
      timestamp: new Date().getTime()
    };
    
    localStorage.setItem('billboard_application_form_data', JSON.stringify(dataToSave));
  }
  
  // Load form data from localStorage
  loadFormDataFromLocalStorage() {
    const savedData = localStorage.getItem('billboard_application_form_data');
    
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        
        // Check if data is not too old (24 hours)
        const currentTime = new Date().getTime();
        const dataAge = currentTime - parsedData.timestamp;
        const maxAge = 24 * 60 * 60 * 1000; // 24 hours
        
        if (dataAge < maxAge) {
          delete parsedData.timestamp; // Remove timestamp before patching
          this.verificationForm.patchValue(parsedData);
          console.log('Loaded saved application form data:', parsedData);
        } else {
          localStorage.removeItem('billboard_application_form_data');
        }
      } catch (error) {
        console.error('Error loading saved form data:', error);
        localStorage.removeItem('billboard_application_form_data');
      }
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
  selectedScriptFile: File | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      // if you need the file later:
      // const file = input.files[0];
    }
  }

  handleAttachment(action: 'preview' | 'download', field: string) {
    console.log('🔍 handleAttachment called:', { action, field, formData: this.formData });
    
    // Get the script document
    const scriptDoc = this.formData?.scriptDocument || this.formData?.adsDocument;
    const fileName = scriptDoc?.name || 'script-document.pdf';
    
    console.log('🔍 Script document data:', { scriptDoc, fileName });
    
    if (!scriptDoc && !fileName) {
      console.log('❌ No script document found');
      return;
    }
    
    const fileExtension = fileName.split('.').pop()?.toLowerCase();
    
    // Use the actual document URL from the data (like package module does)
    let url = scriptDoc?.url;
    
    console.log('🔍 Document URL:', { url, scriptDocUrl: scriptDoc?.url, fileName, advertisingId: this.advertisingId });

    if (action === 'preview') {
      // Simply open the document directly like other modules
      window.open(url, '_blank');
    } else if (action === 'download') {
      const docDefinition = {
        content: [
          { text: 'Document', style: 'header' },
          { text: `Date: ${new Date().toLocaleDateString()}` },
          { text: ' ' },
          {
            table: {
              headerRows: 1,
              widths: ['*', '*', '*'],
              body: [
                ['Field', 'Value', 'Status'],
                ['Document Type', field, 'Available'],
                ['File Name', fileName, 'Ready'],
              ],
            },
          },
          { text: ' ' },
          { text: `Document: ${field}`, bold: true },
        ],
        styles: {
          header: { fontSize: 18, bold: true },
        },
      };
      this.downloadReport.downloadPdf(docDefinition, fileName);
    }
  }
}