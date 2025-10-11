import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  OnChanges,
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
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FilePreviewComponent } from '../../../../../../components/file-preview/file-preview.component';
import { AdvertisingApiService } from '../../../../../../services/advertisingApi/advertising-api.service';
import { DownloadReportService } from '../../../../../../services/downloadReport/download-report.service';
import { StatusMappingService } from '../../../../../../services/status-mapping.service';
import { StepsComponent, StepsProperties } from '../../../../../../components/steps/steps.component';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { FormsModule } from '@angular/forms';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDescriptionsModule, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { environment } from '../../../../../../../environments/environment';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'billboard-verification-form',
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
    NzRadioModule,
    FormsModule,
    StepsComponent,
    NzDatePickerModule,
    NzDescriptionsModule,
    NzDescriptionsItemComponent,
    NzTagModule,
  ],
  templateUrl: './billboard-verification-form.component.html',
  styleUrl: './billboard-verification-form.component.scss',
})
export class BillboardVerificationFormComponent implements OnChanges {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private advertising: AdvertisingApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute,
    private downloadReport: DownloadReportService,
    private cdr: ChangeDetectorRef,
    private statusMapping: StatusMappingService
  ) { }

  @Input() advertisingId!: string;
  @Input() roleId: any = localStorage.getItem('user_role');
  @Input() config!: StepsProperties;
  @Input() currentStep!: number;
  @Input() formData: any = {};
  @Output() stepChange = new EventEmitter<number>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() formSubmit = new EventEmitter<any>();
  @Output() submit = new EventEmitter<any>();
  @Output() attachment = new EventEmitter<{ action: string; field: string }>();
  @Output() sebabCancel = new EventEmitter<void>();
  @Output() sebabSubmit = new EventEmitter<void>();
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  platformId: any = '';
  usersList: any = [];
  sections: any[] = [];
  fileNames: any = {};

  jenisIklanOptions = [
    { value: 'tv', label: 'Temubual' },
    { value: 'rerayap', label: 'Rerayap' },
    { value: 'videoKlip', label: 'Video Klip' },
    { value: 'liveRead', label: 'Live Read Promo' }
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
      adsSubTitle: [''],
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

    this.getAdvertisingVerification();
    
    // Load saved file information
    this.loadSavedFileNames();
    
    // Note: Removed the immediate formData check since it's asynchronous
    // The form will be populated when the API response is received
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['formData'] && this.formData && Object.keys(this.formData).length > 0) {
      this.createSectionsFromFormData();
      // Use setTimeout to ensure form is fully initialized
      setTimeout(() => {
        this.populateFormWithData();
      }, 100);
    }
  }

  getAdvertisingVerification() {
    const applicationId = this.route.snapshot.paramMap.get('id');
    
    // If formData is already provided from parent component, use it
    if (this.formData && this.formData.application && Object.keys(this.formData.application).length > 0) {
      console.log('✅ Using formData from parent component:', this.formData);
      this.createSectionsFromFormData();
      this.populateFormWithData();
      this.cdr.detectChanges(); // Force change detection
      return;
    }
    
    // If viewing existing application (not ID = '1'), load from API
    if (applicationId && applicationId !== '1') {
      console.log('Loading application with ID:', applicationId);
      console.log('Current user role:', this.roleId);
      console.log('API URL being called:', `${environment.apiUrl || 'http://localhost:8000/api'}/materials/${applicationId}`);
      
      this.advertising.getMaterialApplication(applicationId).subscribe({
        next: (response: any) => {
          console.log('API Response:', response);
          if (response.success && response.data) {
            // Map API response to expected format
            this.formData = { 
              application: {
                clientName: response.data.client_name,
                applicantName: response.data.register_name,
                applicantPhone: response.data.register_contact,
                applicantEmail: response.data.register_email,
                applicationDate: response.data.application_date,
                adsTitle: response.data.title,
                adsSubTitle: response.data.subtitle,
                adsCategoryDesc: response.data.ad_category,
                adsTypeDesc: response.data.ad_type,
                languageDesc: response.data.language,
                duration: response.data.duration,
                broadcastDate: response.data.release_date,
                stationDesc: response.data.station
              },
              documents: response.data.documents || []
            };
            console.log('✅ Mapped API data to formData:', this.formData);
            console.log('✅ Real data set in formData:', this.formData);
            console.log('✅ Application data:', this.formData.application);
            console.log('✅ Sections before creation:', this.sections);
            this.createSectionsFromFormData();
            console.log('✅ Sections after creation:', this.sections);
            
            // Force update sections with real data
            this.updateSectionsWithRealData();
            this.populateFormWithData();
            this.cdr.detectChanges(); // Force change detection
            console.log('✅ Change detection triggered');
            
            // Additional debugging
            setTimeout(() => {
              console.log('✅ Final check - sections:', this.sections);
              console.log('✅ Final check - formData:', this.formData);
            }, 500);
          } else {
            console.log('⚠️ API returned success=false, but we have real data in response');
            console.log('⚠️ This should not happen - API is working but success=false');
          }
        },
        error: (error: any) => {
          console.error('Error loading application:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.error?.message);
          
          // Try to find the application in the billboard list instead
          console.log('Trying to find application in billboard list...');
          this.advertising.getBillboardMaterials().subscribe({
            next: (listResponse: any) => {
              console.log('Billboard list response:', listResponse);
              if (listResponse.success && listResponse.data?.data) {
                const foundApp = listResponse.data.data.find((app: any) => app.id == applicationId);
                if (foundApp) {
                  console.log('Found application in list:', foundApp);
                  this.formData = { 
                    application: {
                      clientName: foundApp.client_name,
                      applicantName: foundApp.register_name,
                      applicantPhone: foundApp.register_contact,
                      applicantEmail: foundApp.register_email,
                      applicationDate: foundApp.application_date,
                      adsTitle: foundApp.title,
                      adsSubTitle: foundApp.subtitle,
                      adsCategoryDesc: foundApp.ad_category,
                      adsTypeDesc: foundApp.ad_type,
                      languageDesc: foundApp.language,
                      duration: foundApp.duration,
                      broadcastDate: foundApp.release_date,
                      stationDesc: foundApp.station
                    },
                    documents: foundApp.documents || []
                  };
                  this.createSectionsFromFormData();
                  this.populateFormWithData();
                } else {
                  console.log('Application not found in billboard list');
                }
              } else {
                console.log('No billboard applications found');
              }
            },
            error: (listError: any) => {
              console.error('Error loading billboard list:', listError);
            }
          });
        }
      });
    } else {
      // For new applications (ID = '1') or no data, use existing logic
      console.log('Using new application flow or existing form data');
      if (this.formData && Object.keys(this.formData).length > 0) {
        this.createSectionsFromFormData();
      } else {
        console.log('No additional data loading needed');
      }
    }
  }
  
  loadDummyData() {
    console.error('🚫 loadDummyData() called - THIS SHOULD NOT HAPPEN!');
    console.error('🚫 Stack trace:', new Error().stack);
    // DO NOT LOAD DUMMY DATA - we want real data only
    return;
  }

  // Debug getter to see what's being displayed in template
  get debugFormData() {
    console.log('🔍 Template accessing formData:', this.formData);
    console.log('🔍 Template accessing formData.application:', this.formData?.application);
    console.log('🔍 Template accessing formData.application.clientName:', this.formData?.application?.clientName);
    return this.formData;
  }

  // Debug method to get type information
  getType(value: any): string {
    return typeof value;
  }

  // Debug method to check if data is properly set
  isDataLoaded(): boolean {
    return !!(this.formData && this.formData.application && Object.keys(this.formData.application).length > 0);
  }

  // Debug method to get number of application keys
  getApplicationKeysCount(): number {
    return this.formData?.application ? Object.keys(this.formData.application).length : 0;
  }
  
  // Update sections with real data from API
  updateSectionsWithRealData() {
    if (!this.formData?.application) return;
    
    const app = this.formData.application;
    console.log('🔄 Updating sections with real data:', app);
    
    this.sections = [
      {
        title: 'Maklumat Pendaftar',
        data: [
          { label: 'Nama Pendaftar', value: app.applicantName || '-' },
          { label: 'Nombor untuk Dihubungi', value: app.applicantPhone || '-' },
          { label: 'Emel', value: app.applicantEmail || '-' }
        ]
      },
      {
        title: 'Maklumat Pemegang Syer',
        data: [
          { label: 'Nama Klien', value: app.clientName || '-' },
          { label: 'Tarikh Permohonan', value: app.applicationDate || '-' },
          { label: 'Kategori Iklan', value: app.adsCategoryDesc || '-' },
          { label: 'Tajuk', value: app.adsTitle || '-' },
          { label: 'Sub-Tajuk', value: app.adsSubTitle || '-' },
          { label: 'Jenis Iklan', value: app.adsTypeDesc || '-' },
          { label: 'Bahasa', value: app.languageDesc || '-' },
          { label: 'Durasi', value: app.duration || '-' },
          { label: 'Tarikh Siaran', value: app.broadcastDate || '-' },
          { label: 'Stesen', value: app.stationDesc || '-' }
        ]
      }
    ];
    
    console.log('🔄 Updated sections:', this.sections);
    this.cdr.detectChanges();
  }

  createSectionsFromFormData() {
    const applicationData = this.formData.application || {};
    const documentData = this.formData.documents || {};
    
    console.log('Creating sections from form data:', { applicationData, documentData });
    
    this.sections = [
      {
        title: 'Maklumat Pendaftar',
        data: [
          { label: 'Nama Pendaftar', value: applicationData.applicantName || '-' },
          { label: 'Nombor untuk Dihubungi', value: applicationData.applicantPhone || '-' },
          { label: 'Emel', value: applicationData.applicantEmail || '-' }
        ]
      },
      {
        title: 'Maklumat Pemegang Syer',
        data: [
          { label: 'Nama Klien', value: applicationData.clientName || '-' },
          { label: 'Tarikh Permohonan', value: applicationData.applicationDate || '-' },
          { label: 'Kategori Iklan', value: applicationData.adsCategoryDesc || applicationData.adCategory || '-' },
          { label: 'Tajuk', value: applicationData.adsTitle || applicationData.title || '-' },
          { label: 'Jenis Iklan', value: applicationData.adsTypeDesc || applicationData.adType || '-' },
          { label: 'Bahasa', value: applicationData.languageDesc || applicationData.language || '-' },
          { label: 'Durasi', value: applicationData.duration || '-' },
          { label: 'Tarikh Siaran', value: applicationData.broadcastDate || applicationData.releaseDate || '-' },
          { label: 'Stesen', value: applicationData.stationDesc || applicationData.station || '-' }
        ]
      },
      {
        title: 'Dokumen yang Dimuat Naik',
        data: [
          { 
            label: 'Dokumen Iklan/Skrip', 
            value: applicationData.adsDocument?.name || documentData.fileNames?.form1 || documentData.adsDocument?.name || 'Belum dimuat naik' 
          },
          { 
            label: 'Bahan Iklan', 
            value: documentData.fileNames?.form2 || documentData.adsMaterial?.name || 'Belum dimuat naik' 
          },
          { 
            label: 'FINAS', 
            value: documentData.fileNames?.form2 || 'Belum dimuat naik' 
          },
          { 
            label: 'LPF', 
            value: documentData.fileNames?.form3 || 'Belum dimuat naik' 
          },
          { 
            label: 'KKLIU', 
            value: documentData.fileNames?.form4 || 'Belum dimuat naik' 
          },
          { 
            label: 'JAKIM', 
            value: documentData.fileNames?.form5 || 'Belum dimuat naik' 
          },
          { 
            label: 'Dokumen Lain', 
            value: Object.keys(documentData.fileNames || {}).filter(key => 
              key.startsWith('form') && documentData.fileNames[key]
            ).length > 2 ? 'Ada dokumen tambahan' : 'Tiada dokumen tambahan'
          }
        ]
      }
    ];
  }

  populateFormWithData() {
    if (this.formData && this.verificationForm) {
      const applicationData = this.formData.application || {};
      const documentData = this.formData.documents || {};
      
      console.log('Populating verification form with data:', { applicationData, documentData });
      console.log('Full formData received:', this.formData);
      console.log('adsTypeDesc in applicationData:', applicationData.adsTypeDesc);
      console.log('adsCategoryDesc in applicationData:', applicationData.adsCategoryDesc);
      console.log('languageDesc in applicationData:', applicationData.languageDesc);
      console.log('Form controls available:', this.verificationForm.controls);
      
      // Populate the form with the received data
      this.verificationForm.patchValue({
        applicantName: applicationData.applicantName || '',
        applicantPhone: applicationData.applicantPhone || '',
        applicantEmail: applicationData.applicantEmail || '',
        clientName: applicationData.clientName || '',
        applicationDate: applicationData.applicationDate || '',
        adsTitle: applicationData.adsTitle || applicationData.title || '',
        adsSubTitle: applicationData.adsSubTitle || '',
        adsCategoryDesc: applicationData.adsCategoryDesc || applicationData.adCategory || '',
        adsTypeDesc: applicationData.adsTypeDesc || applicationData.adType || '',
        languageDesc: applicationData.languageDesc || applicationData.language || '',
        duration: applicationData.duration || '',
        broadcastDate: applicationData.broadcastDate || applicationData.releaseDate || '',
        stationDesc: applicationData.stationDesc || applicationData.station || '',
        adsDocument: {
          name: applicationData.adsDocument?.name || documentData.adsDocument?.name || documentData.fileNames?.form1 || '',
          size: applicationData.adsDocument?.size || documentData.adsDocument?.size || '',
          type: applicationData.adsDocument?.type || documentData.adsDocument?.type || '',
          url: applicationData.adsDocument?.url || documentData.adsDocument?.url || ''
        },
        adsMaterial: {
          name: documentData.adsMaterial?.name || documentData.fileNames?.form2 || '',
          size: documentData.adsMaterial?.size || '',
          type: documentData.adsMaterial?.type || '',
          url: documentData.adsMaterial?.url || ''
        },
        supportingDocument: {
          finas: documentData.fileNames?.form2 || documentData.supportingDocument?.finas || '',
          lpf: documentData.fileNames?.form3 || documentData.supportingDocument?.lpf || '',
          kkliu: documentData.fileNames?.form4 || documentData.supportingDocument?.kkliu || '',
          jakim: documentData.fileNames?.form5 || documentData.supportingDocument?.jakim || '',
          notmal: documentData.fileNames?.form6 || documentData.supportingDocument?.notmal || '',
          mqa: documentData.fileNames?.form7 || documentData.supportingDocument?.mqa || '',
          foodQC: documentData.fileNames?.form8 || documentData.supportingDocument?.foodQC || '',
          laborAct: documentData.fileNames?.form9 || documentData.supportingDocument?.laborAct || '',
          cpr: documentData.fileNames?.form10 || documentData.supportingDocument?.cpr || '',
          dbp: documentData.fileNames?.form11 || documentData.supportingDocument?.dbp || '',
          lrmp: documentData.fileNames?.form12 || documentData.supportingDocument?.lrmp || '',
          others: documentData.fileNames?.form13 || documentData.supportingDocument?.others || ''
        }
      });
      
      console.log('Form values after patch:', this.verificationForm.value);
      console.log('adsTypeDesc control value:', this.verificationForm.get('adsTypeDesc')?.value);
      console.log('adsDocument control value:', this.verificationForm.get('adsDocument')?.value);
      
      // Force change detection
      setTimeout(() => {
        console.log('Form values after timeout:', this.verificationForm.value);
      }, 200);
    }
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.verificationForm.patchValue({ dokumen: file });
    }
  }


    onFormSubmit() {
    // Skip validation for admin roles (provider, admin, approver, rtm)
    const adminRoles = ['provider', 'admin', 'approver', 'rtm', 'staff'];
    const isAdmin = adminRoles.includes(this.roleId);
    
    if (!isAdmin && this.verificationForm.invalid) {
      this.modal.error({
        nzTitle: 'Ralat',
        nzContent: 'Sila isi semua medan yang diperlukan sebelum menghantar.',
      });
      return;
    }

    this.modal.confirm({
      nzTitle: '<i>Adakah anda pasti?</i>',
      nzContent: '<b>Adakah anda pasti ingin menghantar permohonan semakan skrip/rangka cerita Billboard ini untuk kelulusan?</b>',
      nzOnOk: () => {
        const verificationData = this.verificationForm.value;
        
        // Get combined form data from previous steps
        const combinedData = this.getCombinedFormData();
        const applicationData = combinedData.application || {};
        
        // Map form values to backend validation values
        const mapAdType = (formValue: string) => {
          const mapping: any = {
            'tv': 'interview',
            'rerayap': 'rerayap', 
            'videoKlip': 'video_clip',
            'liveRead': 'live_read_promo',
            'jingles': 'jingle',
            'others': 'other'
          };
          return mapping[formValue] || 'interview';
        };
        
        const mapAdCategory = (formValue: string) => {
          const mapping: any = {
            'tempatan': 'local',
            'kakianAsing': 'foreign'
          };
          return mapping[formValue] || 'local';
        };
        
        // Use actual form data from previous steps
        const submissionData: any = {
          client_name: applicationData.clientName || verificationData.clientName,
          register_name: applicationData.applicantName || verificationData.applicantName,
          register_contact: applicationData.applicantPhone || verificationData.applicantPhone,
          register_email: applicationData.applicantEmail || verificationData.applicantEmail,
          media_type: 'billboard',
          title: applicationData.adsTitle || verificationData.adsTitle,
          subtitle: applicationData.adsSubTitle || verificationData.adsSubTitle || '',
          ad_category: mapAdCategory(applicationData.adsCategoryDesc || verificationData.adsCategoryDesc || 'tempatan'),
          ad_type: mapAdType(applicationData.adsTypeDesc || verificationData.adsTypeDesc || 'rerayap'),
          language: applicationData.languageDesc || verificationData.languageDesc || 'bahasa',
          duration: parseInt(applicationData.duration || verificationData.duration || '30'),
          application_date: applicationData.applicationDate || verificationData.applicationDate || new Date().toISOString().split('T')[0],
          release_date: applicationData.broadcastDate || verificationData.broadcastDate || new Date().toISOString().split('T')[0],
          station: applicationData.stationDesc || verificationData.stationDesc || 'RTM',
          status: 'submitted'
        };
        
        // Add documents if available
        const documents = this.prepareDocumentsForSubmission();
        if (documents.length > 0) {
          submissionData.documents = documents;
        }
        
        console.log('Submitting material application:', submissionData);
        console.log('Combined form data:', combinedData);
        
        // Submit to API using the correct endpoint
        this.advertising.createMaterialApplication(submissionData).subscribe({
          next: (response: any) => {
            console.log('Application submitted successfully:', response);
            
            // Clear localStorage after successful submission
            localStorage.removeItem('billboard_form_data');
            localStorage.removeItem('billboard_application_form_data');
            localStorage.removeItem('billboard_document_form_data');
            localStorage.removeItem('billboard_document_files');
            localStorage.removeItem('billboard_script_file');
            
            this.formSubmit.emit(response.data);
            
            const resultType = '1'; // Permohonan dihantar untuk semakan
            this.router.navigate(['/result/advertisement_material'], {
              queryParams: { resultType, advertisementId: response.data?.id || null },
            });
          },
          error: (error: any) => {
            console.error('Error submitting application:', error);
            console.error('Error details:', error.error);
            console.error('Submission data:', submissionData);
            
            let errorMessage = 'Gagal menghantar permohonan. Sila cuba lagi.';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            } else if (error.message) {
              errorMessage = error.message;
            }
            
            this.modal.error({
              nzTitle: 'Ralat',
              nzContent: errorMessage,
            });
          }
        });
      },
    });
  }
  
  // Get combined form data from parent component or localStorage
  getCombinedFormData() {
    const applicationId = this.route.snapshot.paramMap.get('id');
    
    // If ID is "1", it's a new application - get data from localStorage
    if (applicationId === '1') {
      const savedApplicationData = JSON.parse(localStorage.getItem('billboard_application_form_data') || '{}');
      const savedDocumentData = JSON.parse(localStorage.getItem('billboard_document_form_data') || '{}');
      const savedScriptFile = JSON.parse(localStorage.getItem('billboard_script_file') || '{}');
      const savedDocumentFiles = JSON.parse(localStorage.getItem('billboard_document_files') || '{}');
      
      return {
        application: savedApplicationData,
        documents: {
          ...savedDocumentData,
          adsDocument: savedScriptFile.name ? {
            name: savedScriptFile.name,
            size: savedScriptFile.size,
            type: savedScriptFile.type
          } : null,
          fileNames: Object.keys(savedDocumentFiles).reduce((acc: any, key: string) => {
            acc[key] = savedDocumentFiles[key].name;
            return acc;
          }, {})
        },
        media_type: 'billboard'
      };
    }
    
    // For existing applications, use API data
    if (this.formData && Object.keys(this.formData).length > 0) {
      return {
        application: this.formData,
        documents: {},
        media_type: 'billboard'
      };
    }
    
    // Fallback to empty structure
    return {
      application: {},
      documents: {},
      media_type: 'billboard'
    };
  }
  
  // Prepare documents array for API submission
  prepareDocumentsForSubmission(): any[] {
    const documents: any[] = [];
    
    // Only add documents if fileNames exist
    if (!this.fileNames) {
      return documents;
    }
    
    // Add script document if exists
    if (this.fileNames.form1) {
      documents.push({
        document_type: 'story_outline',
        file_name: this.fileNames.form1,
        file_path: '/temp/' + this.fileNames.form1,
        file_size: '0',
        mime_type: 'application/pdf'
      });
    }
    
    // Add supporting documents
    const documentTypes = {
      form2: 'FINAS',
      form3: 'LPF', 
      form4: 'KKLIU',
      form5: 'JAKIM',
      form6: 'NOT_MAL',
      form7: 'MQA',
      form8: 'FoodQuality',
      form9: 'LaborAct',
      form10: 'ConsumerProtection',
      form11: 'DBP',
      form12: 'PesticideBoard',
      form13: 'OtherActs'
    };
    
    Object.keys(documentTypes).forEach(formKey => {
      if (this.fileNames[formKey]) {
        documents.push({
          document_type: documentTypes[formKey as keyof typeof documentTypes],
          file_name: this.fileNames[formKey],
          file_path: '/temp/' + this.fileNames[formKey],
          file_size: '0',
          mime_type: 'application/pdf'
        });
      }
    });
    
    return documents;
  }
  onSubmit(type: any) {
    if (type === 5) {
      // Approve application - navigate to result page
      this.modal.confirm({
        nzTitle: '<i>Adakah anda pasti?</i>',
        nzContent: '<b>Adakah anda pasti semua maklumat Permohonan Bahan Iklan Semakan Skrip Billboard Lengkap?</b>',
        nzOnOk: () => {
          // Set status based on user type
          const currentStatus = this.formData?.application?.status;
          const userType = this.roleId;
          
          let newStatus = 'under_review'; // Default
          
          // Provider: diluluskan -> under_review (semak)
          // Approver: diluluskan -> approved (lulus)
          if (userType === 'provider' || userType === '1') {
            newStatus = 'under_review'; // Provider: semak
          } else if (userType === 'approver' || userType === '2') {
            newStatus = 'approved'; // Approver: lulus
          }
          this.updateApplicationStatus(newStatus, 'Permohonan diluluskan');
        },
      });
    } else if (type === 0) {
      // Reject application - navigate to result page
      let rejectionReason = '';
      this.modal.confirm({
        nzTitle: '<i>Tolak Permohonan?</i>',
        nzContent: `
          <b>Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.</b>
          <textarea nz-input id="rejectionReason" placeholder="Masukkan sebab tolakan (jika ada)" rows="4" style="width: 100%; margin-top: 10px;"></textarea>
        `,
        nzOnOk: () => {
          const textarea = document.getElementById('rejectionReason') as HTMLTextAreaElement;
          rejectionReason = textarea ? textarea.value : '';
          
          // Set status based on user type
          const currentStatus = this.formData?.application?.status;
          const userType = this.roleId;
          
          let newStatus = 'rejected'; // Default
          
          // Provider: tidak diluluskan -> needs_update (kuiri)
          // Approver: tidak diluluskan -> rejected (tidak diluluskan)
          if (userType === 'provider' || userType === '1') {
            newStatus = 'needs_update'; // Provider: kuiri
          } else if (userType === 'approver' || userType === '2') {
            newStatus = 'rejected'; // Approver: tidak diluluskan
          }
          this.updateApplicationStatus(newStatus, rejectionReason);
        },
      });
    } else if (type === 1) {
      // Query application - set status to KUIRI
      let queryReason = '';
      this.modal.confirm({
        nzTitle: '<i>Hantar Kuiri?</i>',
        nzContent: `
          <b>Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.</b>
          <textarea nz-input id="queryReason" placeholder="Masukkan sebab kuiri (jika ada)" rows="4" style="width: 100%; margin-top: 10px;"></textarea>
        `,
        nzOnOk: () => {
          const textarea = document.getElementById('queryReason') as HTMLTextAreaElement;
          queryReason = textarea ? textarea.value : '';
          
          // Determine new status based on current status
          const currentStatus = this.formData?.application?.status;
          let newStatus = 'needs_update'; // Default
          
          // Provider: hantar -> needs_update (kuiri)
          // Approver: under_review -> needs_update (kuiri)
          if (currentStatus === 'submitted' || currentStatus === 'hantar') {
            newStatus = 'needs_update'; // Provider: hantar -> kuiri
          } else if (currentStatus === 'under_review' || currentStatus === 'semak') {
            newStatus = 'needs_update'; // Approver: semak -> kuiri
          }
          
          this.updateApplicationStatus(newStatus, queryReason);
        },
      });
    }
  }

  onApprove() {
    // Approve application - keep status unchanged
    this.modal.confirm({
      nzTitle: '<i>Adakah anda pasti?</i>',
      nzContent: '<b>Adakah anda pasti semua maklumat Permohonan Bahan Iklan Semakan Skrip Billboard Lengkap?</b>',
      nzOnOk: () => {
        this.modal.success({
          nzTitle: 'Berjaya',
          nzContent: 'Permohonan telah diluluskan. Status kekal sebagai submitted.'
        });
        
        // Navigate back to list without changing status
        this.router.navigate(['/advertisement/material/script/billboard']);
      },
    });
  }

  /**
   * Update application status via API
   */
  private updateApplicationStatus(status: string, comments: string = '') {
    const applicationId = this.advertisingId || this.route.snapshot.paramMap.get('id');
    
    if (!applicationId || applicationId === '1') {
      this.modal.error({
        nzTitle: 'Error',
        nzContent: 'Application ID not found or invalid'
      });
      return;
    }

    // Simple API call to update status
    this.advertising.updateMaterialApplicationStatus(applicationId, {
      status,
      remarks: comments
    }).subscribe({
      next: (response) => {
        this.modal.success({
          nzTitle: 'Berjaya',
          nzContent: `Status permohonan telah dikemaskini kepada: ${this.getMalayStatus(status)}`
        });

        // Navigate to result page based on status
        let resultType = '4'; // Default
        if (status === 'approved') {
          resultType = '6'; // Diluluskan
        } else if (status === 'rejected') {
          resultType = '5'; // Ditolak
        } else if (status === 'needs_update') {
          resultType = '5'; // Kuiri
        }

        this.router.navigate(['/result/advertisement_material'], {
          queryParams: { 
            resultType, 
            advertisementId: this.advertisingId,
            rejectionReason: comments || null
          },
        });
      },
      error: (error) => {
        console.error('Error updating status:', error);
        this.modal.error({
          nzTitle: 'Error',
          nzContent: 'Gagal mengemaskini status permohonan. Sila cuba lagi.'
        });
      }
    });
  }

  /**
   * Get checklist data for provider review
   */
  private getChecklistData(): any {
    // Return checklist data if available
    return {
      // Add checklist items here
    };
  }

  /**
   * Get status label in Malay
   */
  getStatusLabel(status: string): string {
    return this.statusMapping.getStatusLabel(status);
  }

  /**
   * Get status color for UI
   */
  getStatusColor(status: string): string {
    return this.statusMapping.getStatusColor(status);
  }

  /**
   * Get status description
   */
  getStatusDescription(status: string): string {
    return this.statusMapping.getStatusDescription(status);
  }

  /**
   * Check if status requires client action
   */
  requiresClientAction(status: string): boolean {
    return this.statusMapping.requiresClientAction(status);
  }

  /**
   * Check if status allows resubmission
   */
  allowsResubmission(status: string): boolean {
    return this.statusMapping.allowsResubmission(status);
  }

  /**
   * Get current application status
   */
  getCurrentStatus(): string {
    return this.formData?.application?.status || 'draft';
  }

  /**
   * Resubmit application (for client)
   */
  resubmitApplication() {
    this.modal.confirm({
      nzTitle: 'Hantar Semula Permohonan?',
      nzContent: 'Adakah anda pasti mahu hantar semula permohonan ini?',
      nzOnOk: () => {
        // Navigate to edit form or resubmit
        this.router.navigate(['/advertisement/material/script/billboard'], {
          queryParams: { 
            edit: this.advertisingId,
            resubmit: true
          }
        });
      }
    });
  }

  /**
   * View comments/rejection reason
   */
  viewComments() {
    const currentStatus = this.getCurrentStatus();
    const comments = this.formData?.application?.comments || 'Tiada komen tersedia.';
    
    this.modal.info({
      nzTitle: currentStatus === 'kuiri' ? 'Komen Kuiri' : 'Sebab Penolakan',
      nzContent: comments,
      nzOkText: 'Tutup'
    });
  }

  /**
   * Submit application (for draft applications)
   */
  submitApplication() {
    this.modal.confirm({
      nzTitle: 'Hantar Permohonan?',
      nzContent: 'Adakah anda pasti mahu hantar permohonan ini untuk semakan?',
      nzOnOk: () => {
        // If this is an existing application, submit it for review
        if (this.advertisingId && this.advertisingId !== '1') {
          this.submitForReview();
        } else {
          // If this is a new application, emit the form submit event to parent component
          this.formSubmit.emit(this.formData);
        }
      }
    });
  }

  /**
   * Submit existing application for review
   */
  private submitForReview() {
    this.advertising.submitMaterialApplicationForReview(this.advertisingId).subscribe({
      next: (response: any) => {
        console.log('Application submitted for review successfully:', response);
        
        this.modal.success({
          nzTitle: 'Berjaya',
          nzContent: 'Permohonan telah dihantar untuk semakan!'
        });
        
        // Reload the application data to update the status
        this.getAdvertisingVerification();
      },
      error: (error: any) => {
        console.error('Error submitting application for review:', error);
        this.modal.error({
          nzTitle: 'Ralat',
          nzContent: 'Gagal menghantar permohonan untuk semakan. Sila cuba lagi.'
        });
      }
    });
  }


// Load saved file names from localStorage
loadSavedFileNames() {
  const savedScriptFile = JSON.parse(localStorage.getItem('billboard_script_file') || '{}');
  const savedDocumentFiles = JSON.parse(localStorage.getItem('billboard_document_files') || '{}');
  
  // Initialize fileNames object
  this.fileNames = {
    form1: savedScriptFile.name || '',
    form2: savedDocumentFiles.form2?.name || '',
    form3: savedDocumentFiles.form3?.name || '',
    form4: savedDocumentFiles.form4?.name || '',
    form5: savedDocumentFiles.form5?.name || '',
    form6: savedDocumentFiles.form6?.name || '',
    form7: savedDocumentFiles.form7?.name || '',
    form8: savedDocumentFiles.form8?.name || '',
    form9: savedDocumentFiles.form9?.name || '',
    form10: savedDocumentFiles.form10?.name || '',
    form11: savedDocumentFiles.form11?.name || '',
    form12: savedDocumentFiles.form12?.name || '',
    form13: savedDocumentFiles.form13?.name || ''
  };
  
  console.log('Loaded file names for verification:', this.fileNames);
}

onFileSelected(event: any, key: string): void {
  const file = event.target.files[0];
  if (file) {
    this.fileNames[key] = file.name; // show filename in input
    
    // Save to localStorage
    if (key === 'form1') {
      // Save script file
      const fileInfo = {
        name: file.name,
        size: file.size,
        type: file.type,
        timestamp: new Date().getTime()
      };
      localStorage.setItem('billboard_script_file', JSON.stringify(fileInfo));
    } else {
      // Save document file
      const savedFiles = JSON.parse(localStorage.getItem('billboard_document_files') || '{}');
      savedFiles[key] = {
        name: file.name,
        size: file.size,
        type: file.type,
        timestamp: new Date().getTime()
      };
      localStorage.setItem('billboard_document_files', JSON.stringify(savedFiles));
    }
    
    console.log('File selected and saved:', key, file.name);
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

  // Simple method to convert English status to Malay
  getMalayStatus(status: string): string {
    const statusMap: { [key: string]: string } = {
      'approved': 'Lulus',
      'rejected': 'Tidak Diluluskan',
      'needs_update': 'Kuiri',
      'submitted': 'Hantar',
      'under_review': 'Semak'
    };
    return statusMap[status] || status;
  }
}