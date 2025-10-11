import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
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
import { FilePreviewComponent } from '../../../../../../components/file-preview/file-preview.component';
import { AdvertisingApiService } from '../../../../../../services/advertisingApi/advertising-api.service';
import { DownloadReportService } from '../../../../../../services/downloadReport/download-report.service';
import { StepsComponent, StepsProperties } from '../../../../../../components/steps/steps.component';
import { environment } from '../../../../../../../environments/environment';
import { NzDescriptionsModule, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';

@Component({
  selector: 'billboard-document-form',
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
      NzDescriptionsModule,
    NzDescriptionsItemComponent,
  ],
  templateUrl: './billboard-document-form.component.html',
  styleUrl: './billboard-document-form.component.scss',
})
export class BillboardDocumentFormComponent implements OnInit, OnChanges {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private advertising: AdvertisingApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private downloadReport: DownloadReportService
  ) { }

  
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  platformId: any = '';
  usersList: any = [];

 @Input() roleId: any = localStorage.getItem('user_role');
  @Input() advertisingId!: string;
  @Input() config!: StepsProperties;
  @Input() currentStep!: number;
  @Input() formData: any = {};
  @Input() savedFormData: any = {};
  @Input() applicationData: any = {};
  @Output() stepChange = new EventEmitter<number>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() formSubmit = new EventEmitter<any>();
  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();




  ngOnInit(): void {
    console.log('Document form initialized with application data:', this.applicationData);
    console.log('Document form initialized with form data:', this.formData);
    
    this.verificationForm = this.fb.group({
      id: [''],
      clientName: [''],
      applicantName: [''],
      applicantPhone: [''],
      applicantEmail: [''],
      applicationDate: [''],
      adsPlatformId: [''],
      adsPlatformDesc: [''],
      adsTitle: [''],
      adsCategoryId: [''],
      adsCategoryDesc: [''],
      adsTypeId: [''],
      adsTypeDesc: [''],
      languageId: [''],
      languageDesc: [''],
      duration: [''],
      broadcastDate: [''],
      stationId: [''],
      stationDesc: [''],
      statusId: [''],
      statusDesc: [''],
      adsDocument: this.fb.group({
        name: [''],
        size: [''],
        type: [''],
        url: [''],
      }),
      adsMaterial: this.fb.group({
        name: [''],
        size: [''],
        type: [''],
        url: [''],
      }),
      supportingDocument: this.fb.group({
        finas: [''],
        lpf: [''],
        kkliu: [''],
        jakim: [''],
        notmal: [''],
        mqa: [''],
        foodQC: [''],
        laborAct: [''],
        cpr: [''],
        dbp: [''],
        lrmp: [''],
        others: [''],
      }),
    });

    // Initialize fileNames object with empty values to prevent undefined display
    this.fileNames = {
      form1: '',
      form2: '',
      form3: '',
      form4: '',
      form5: '',
      form6: '',
      form7: '',
      form8: '',
      form9: '',
      form10: '',
      form11: '',
      form12: '',
      form13: ''
    };

    this.getAdvertisingVerification();
    
    // Load saved file information
    this.loadFileInfoFromLocalStorage();
    
    // Load saved document data
    this.loadDocumentDataFromLocalStorage();
    
    // Load saved document form data if available
    if (this.savedFormData && Object.keys(this.savedFormData).length > 0) {
      this.fileNames = { ...this.fileNames, ...this.savedFormData.fileNames };
      console.log('Restored saved document form data:', this.savedFormData);
    }
    
    // Auto-save when fileNames change
    setInterval(() => {
      this.autoSaveDocumentData();
    }, 1000); // Save every second if there are changes
    
    // Populate form with application data if available
    if (this.applicationData && Object.keys(this.applicationData).length > 0) {
      // Use setTimeout to ensure form is fully initialized
      setTimeout(() => {
        this.populateFormWithApplicationData();
      }, 100);
    }
  }
  
  populateFormWithApplicationData() {
    if (this.applicationData && this.verificationForm) {
      console.log('Populating document form with application data:', this.applicationData);
      console.log('adsTypeDesc from application data:', this.applicationData.adsTypeDesc);
      console.log('adType from application data:', this.applicationData.adType);
      console.log('adsCategoryDesc from application data:', this.applicationData.adsCategoryDesc);
      console.log('languageDesc from application data:', this.applicationData.languageDesc);
      
      this.verificationForm.patchValue({
        applicantName: this.applicationData.applicantName || '',
        applicantPhone: this.applicationData.applicantPhone || '',
        applicantEmail: this.applicationData.applicantEmail || '',
        clientName: this.applicationData.clientName || '',
        applicationDate: this.applicationData.applicationDate || '',
        adsTitle: this.applicationData.adsTitle || this.applicationData.title || '',
        adsSubTitle: this.applicationData.adsSubTitle || '',
        adsCategoryDesc: this.applicationData.adsCategoryDesc || this.applicationData.adCategory || '',
        adsTypeDesc: this.applicationData.adsTypeDesc || this.applicationData.adType || '',
        languageDesc: this.applicationData.languageDesc || this.applicationData.language || '',
        duration: this.applicationData.duration || '',
        broadcastDate: this.applicationData.broadcastDate || this.applicationData.releaseDate || '',
        stationDesc: this.applicationData.stationDesc || this.applicationData.station || ''
      });
      
      console.log('Document form after patchValue:', this.verificationForm.value);
    }
  }

  getAdvertisingVerification() {
    // Only use dummy data if no real data is available
    if (!this.applicationData || Object.keys(this.applicationData).length === 0) {
      this.formData = this.advertising.getBillboardMaterials();
      this.verificationForm.patchValue(this.formData.content[0]);
    }
    
    // If formData is provided from parent, use it to populate fileNames
    if (this.formData && this.formData.fileNames) {
      this.fileNames = { ...this.fileNames, ...this.formData.fileNames };
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    // Handle formData input changes (for viewing existing applications)
    if (changes['formData'] && this.formData && Object.keys(this.formData).length > 0) {
      console.log('🔄 Document form received formData (same as verification form):', this.formData);
      
      // Handle the combined data structure (same as verification form)
      if (this.formData.documents) {
        // Extract fileNames from documents structure
        if (this.formData.documents.fileNames) {
          this.fileNames = { ...this.fileNames, ...this.formData.documents.fileNames };
          console.log('✅ Updated fileNames from documents.fileNames:', this.fileNames);
        }
        
        // Extract documents from documents structure
        if (this.formData.documents.documents) {
          this.documents = { ...this.documents, ...this.formData.documents.documents };
          console.log('✅ Updated documents from documents.documents:', this.documents);
        }
        
        // Handle adsDocument if present
        if (this.formData.documents.adsDocument) {
          this.fileNames.form1 = this.formData.documents.adsDocument.name || '';
          this.documents.form1 = this.formData.documents.adsDocument.name || '';
          console.log('✅ Loaded adsDocument:', this.formData.documents.adsDocument);
        }
        
        // Handle supporting documents if present
        if (this.formData.documents.supportingDocument) {
          const supportingDocs = this.formData.documents.supportingDocument;
          // Map supporting document types to form fields
          const docTypeToForm: any = {
            'finas': 'form2',
            'lpf': 'form3',
            'kkliu': 'form4',
            'jakim': 'form5',
            'notmal': 'form6',
            'mqa': 'form7',
            'foodQC': 'form8',
            'laborAct': 'form9',
            'cpr': 'form10',
            'dbp': 'form11',
            'lrmp': 'form12',
            'others': 'form13'
          };
          
          Object.keys(supportingDocs).forEach(docType => {
            const formField = docTypeToForm[docType];
            if (formField && supportingDocs[docType]) {
              this.fileNames[formField] = supportingDocs[docType];
              this.documents[formField] = supportingDocs[docType];
            }
          });
          
          console.log('✅ Loaded supporting documents:', supportingDocs);
        }
      }
      
      // Also handle direct fileNames and documents (fallback)
      if (this.formData.fileNames) {
        this.fileNames = { ...this.fileNames, ...this.formData.fileNames };
        console.log('✅ Updated fileNames (direct):', this.fileNames);
      }
      
      if (this.formData.documents && !this.formData.documents.fileNames) {
        this.documents = { ...this.documents, ...this.formData.documents };
        console.log('✅ Updated documents (direct):', this.documents);
      }
      
      console.log('✅ Document form populated with real data (same structure as verification form)');
    }
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.verificationForm.patchValue({ dokumen: file });
    }
  }


  onNextStep() {
    if (this.verificationForm.valid) {
      const formData = this.verificationForm.value;
      
      // Create FormData for file upload
      const uploadData = new FormData();
      
      // Add application data fields
      Object.keys(this.applicationData || {}).forEach(key => {
        if (this.applicationData[key] !== null && this.applicationData[key] !== undefined) {
          uploadData.append(key, this.applicationData[key]);
        }
      });
      
      // Add form data fields
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== undefined && typeof formData[key] !== 'object') {
          uploadData.append(key, formData[key]);
        }
      });
      
      // Add selected files
      const documentTypes: string[] = [];
      let fileIndex = 0;
      
      Object.keys(this.selectedFiles || {}).forEach(key => {
        const file = this.selectedFiles[key];
        if (file) {
          uploadData.append(`documents[${fileIndex}]`, file);
          
          // Map form field to document type
          const fieldToDocType: any = {
            'form1': 'story_outline',
            'form2': 'FINAS',
            'form3': 'LPF',
            'form4': 'KKLIU',
            'form5': 'JAKIM',
            'form6': 'NOT_MAL',
            'form7': 'MQA',
            'form8': 'FoodQuality',
            'form9': 'LaborAct',
            'form10': 'ConsumerProtection',
            'form11': 'DBP',
            'form12': 'PesticideBoard',
            'form13': 'OtherActs'
          };
          
          documentTypes.push(fieldToDocType[key] || 'other');
          fileIndex++;
        }
      });
      
      // Add document types array
      documentTypes.forEach((docType, index) => {
        uploadData.append(`document_types[${index}]`, docType);
      });
      
      // Add file names for display
      const documentData = {
        fileNames: this.fileNames,
        selectedFiles: this.selectedFiles,
        adsDocument: {
          name: this.fileNames.form1 || '',
          size: '',
          type: '',
          url: ''
        },
        supportingDocument: {
          finas: this.fileNames.form2 || '',
          lpf: this.fileNames.form3 || '',
          kkliu: this.fileNames.form4 || '',
          jakim: this.fileNames.form5 || '',
          notmal: this.fileNames.form6 || '',
          mqa: this.fileNames.form7 || '',
          foodQC: this.fileNames.form8 || '',
          laborAct: this.fileNames.form9 || '',
          cpr: this.fileNames.form10 || '',
          dbp: this.fileNames.form11 || '',
          lrmp: this.fileNames.form12 || '',
          others: this.fileNames.form13 || ''
        }
      };
      
      // Combine application data with document data for display
      const combinedData = {
        ...this.applicationData,
        ...formData,
        ...documentData,
        uploadData: uploadData // Include FormData for actual upload
      };
      
      console.log('Document form submitting combined data:', combinedData);
      this.formSubmit.emit(combinedData);
    } else {
      this.modal.error({
        nzTitle: 'Ralat',
        nzContent: 'Sila isi semua medan yang diperlukan sebelum meneruskan.',
      });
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


fileNames: any = {};
documents: any = {};
selectedFiles: any = {};

onFileSelected(event: any, key: string): void {
  const file = event.target.files[0];
  if (file) {
    this.fileNames[key] = file.name; // show filename in input
    
    // Store the actual file object for later upload
    if (!this.selectedFiles) {
      this.selectedFiles = {};
    }
    this.selectedFiles[key] = file;
    
    // Save file information to localStorage
    this.saveFileInfoToLocalStorage(key, file);
    
    // Auto-save document data immediately
    this.autoSaveDocumentData();
    
    console.log('File selected and saved:', key, file.name);
    // TODO: upload or store file here
  }
}

// Auto-save document data
autoSaveDocumentData() {
  const documentData = {
    fileNames: this.fileNames,
    formData: this.verificationForm.value,
    timestamp: new Date().getTime()
  };
  
  localStorage.setItem('billboard_document_form_data', JSON.stringify(documentData));
}

// Load document data from localStorage
loadDocumentDataFromLocalStorage() {
  const savedData = localStorage.getItem('billboard_document_form_data');
  
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      
      // Check if data is not too old (24 hours)
      const currentTime = new Date().getTime();
      const dataAge = currentTime - parsedData.timestamp;
      const maxAge = 24 * 60 * 60 * 1000;
      
      if (dataAge < maxAge) {
        this.fileNames = { ...this.fileNames, ...parsedData.fileNames };
        
        if (parsedData.formData) {
          this.verificationForm.patchValue(parsedData.formData);
        }
        
        console.log('Loaded document data from localStorage:', parsedData);
      } else {
        localStorage.removeItem('billboard_document_form_data');
      }
    } catch (error) {
      console.error('Error loading document data:', error);
      localStorage.removeItem('billboard_document_form_data');
    }
  }
}

// Save file information to localStorage
saveFileInfoToLocalStorage(key: string, file: File) {
  const fileInfo = {
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified,
    timestamp: new Date().getTime()
  };
  
  const savedFiles = JSON.parse(localStorage.getItem('billboard_document_files') || '{}');
  savedFiles[key] = fileInfo;
  
  localStorage.setItem('billboard_document_files', JSON.stringify(savedFiles));
  console.log('File info saved:', key, fileInfo);
}

// Load file information from localStorage
loadFileInfoFromLocalStorage() {
  const savedFiles = localStorage.getItem('billboard_document_files');
  
  if (savedFiles) {
    try {
      const parsedFiles = JSON.parse(savedFiles);
      
      // Restore file names
      Object.keys(parsedFiles).forEach(key => {
        if (parsedFiles[key] && parsedFiles[key].name) {
          this.fileNames[key] = parsedFiles[key].name;
        }
      });
      
      console.log('Loaded file info from localStorage:', parsedFiles);
    } catch (error) {
      console.error('Error loading file info:', error);
    }
  }
}


  handleAttachment(action: 'preview' | 'download', field: string) {
    // Get the actual document URL from API data like pakejiklan
    let documentUrl = '';
    
    // Find the document in the API response data
    if (this.formData && this.formData.documents) {
      const documents = Array.isArray(this.formData.documents) ? this.formData.documents : [];
      
      // Map field names to document types
      const fieldToDocType: any = {
        'form1': 'story_outline',
        'form2': 'FINAS',
        'form3': 'LPF',
        'form4': 'KKLIU',
        'form5': 'JAKIM',
        'form6': 'NOT_MAL',
        'form7': 'MQA',
        'form8': 'FoodQuality',
        'form9': 'LaborAct',
        'form10': 'ConsumerProtection',
        'form11': 'DBP',
        'form12': 'PesticideBoard',
        'form13': 'OtherActs'
      };
      
      const docType = fieldToDocType[field];
      const document = documents.find((doc: any) => doc.document_type === docType);
      
      if (document && document.file_path) {
        // Check if file path is a dummy/temp path
        if (document.file_path.startsWith('/temp/') || document.file_path.startsWith('temp/')) {
          // For temp files, show a message that document is not available
          this.modal.info({
            nzTitle: 'Document Not Available',
            nzContent: `Document "${document.file_name}" is not yet uploaded to storage. This is a placeholder entry.`
          });
          return;
        } else {
          // Use the actual file path from database like pakejiklan
          documentUrl = `http://localhost:8000/storage/${document.file_path}`;
        }
      }
    }
    
    if (!documentUrl) {
      this.modal.error({
        nzTitle: 'Error',
        nzContent: 'Document not found or not uploaded yet.'
      });
      return;
    }
    
    if (action === 'preview') {
      console.log('Opening document preview:', documentUrl);
      window.open(documentUrl, '_blank');
    } else if (action === 'download') {
      console.log('Downloading document:', documentUrl);
      const link = document.createElement('a');
      link.href = documentUrl;
      link.download = documentUrl.split('/').pop() || 'document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

}
