import { Component, Input, Output, EventEmitter } from '@angular/core';
import {
  ListTableComponent,
  TableHeader,
} from '../../../../../components/list-table/list-table.component';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';
import { AdvertisingApiService } from '../../../../../services/advertisingApi/advertising-api.service';
import { StepsComponent, StepsProperties } from '../../../../../components/steps/steps.component';
import { MediaApplicationFormComponent } from './media-application-form/media-application-form.component';
import { MediaDocumentFormComponent } from './media-document-form/media-document-form.component';
import { MediaVerificationFormComponent } from './media-verification-form/media-verification-form.component';



@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [
    CommonModule,
    ListTableComponent,
    NzFormModule,
    NzCheckboxModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzDividerModule,
    NzGridModule,
    NzImageModule,
    MediaApplicationFormComponent,
    MediaDocumentFormComponent,
    MediaVerificationFormComponent,
    StepsComponent,
    NzRadioModule,
    FormsModule
    

  ],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss',
})
export class MediaComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private advertising: AdvertisingApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute
  ) { }

  @Input() roleId: any = localStorage.getItem('user_role');


  advertisingId: string = '';
  step: number = 1;
  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  platformId: any = '';
  usersList: any = [];


stepsConfig: StepsProperties = {
  type: 'numbers',
  currentStep: 1,
  direction: 'horizontal',
  size: 'default',
  labelPlacement: 'vertical',
  data: [
    { label: 'Maklumat Permohonan' },
    { label: 'Dokumen Sokongan' },
    { label: 'Pengesahan' },
  ],
  status: [],
  onFinish: () => {
    alert('All steps completed!');
  }
};

updateStepStatus(current: number) {
  this.stepsConfig.status = [
    { step: 1, label: current > 1 ? 'finish' : current === 1 ? 'process' : 'wait' },
    { step: 2, label: current > 2 ? 'finish' : current === 2 ? 'process' : 'wait' },
    { step: 3, label: current === 3 ? 'process' : 'wait' },
  ];
}

 listGroup: { value: number | null, label: string }[] = [
    {
      value: null,
      label: 'Semua'
    },
    {
      value: 1,
      label: 'Semakan Skrip'
    },
    {
      value: 2,
      label: 'Bahan Siap'
    },
  ];
  selectedGroup: number | null = null;

   onGroupChange(value: number | null) {
    this.filterData.filters = {
      ...this.filterData.filters, // keep existing filters
      status: value !== null ? [value] : []
    };

    this.getAdvertisingList();
  }


  tableHeaders: TableHeader[] = [
    {
      title: 'No.',
      key: 'number',
      sortable: false,
      filterable: false,
    },
    {
      title: 'Nama Agensi',
      key: 'agencyName',
      sortable: false,
      filterable: false,
    },
    {
      title: 'Jenis Permohonan',
      key: 'applicationType',
      sortable: false,
      filterable: false,
    },
    {
      title: 'Tarikh Permohonan',
      key: 'applicationDate',
      sortable: false,
      filterable: false,
    },
    {
      title: 'Status',
      key: 'status',
      sortable: false,
      filterable: false,
      chips: true,
    },
  ];


  listData: any = [];

  rowActions = [
    {
      label: 'Lihat',
      icon: 'eye',
      callback: (row: any) => this.setadvertisingId(row.id, row.platformId),
    },
  ];

  tableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    chipsColor: {
      status: {
        Draf: 'blue',
        'Dalam Semakan': 'gold',
        Lulus: 'green',
        Dibatalkan: 'red',
        'Tidak Lulus': 'red',
      },
    },
    total: 0,
  };

  filterData = {
    keywords: '',
    sortBy: 'status',
    sortDir: 'asc',
    pageSize: 10,
    pageNumber: 1,
    filters: {},
  };

  total = this.listData.length;
  loadingState = false;
  defaultSort = undefined;
  service = undefined;

  async ngOnInit() {
    await this.getAdvertisingList();
    this.updateStepStatus(this.step); // ensure it's correct at start


    // Subscribe to paramMap to detect changes in advertisingId
    this.route.paramMap.subscribe((params) => {
      const advertisingId = params.get('advertisingId');
      if (advertisingId) {
        this.setadvertisingId(advertisingId, null, false); // You may need to fetch platformId if needed
      } else {
        this.resetadvertisingId(false);
      }
    });
  }

  setadvertisingId(id: any, platform: any, navigate: boolean = true) {
    this.step = 1;
    this.advertisingId = id;
    this.platformId = platform;
    if (navigate) {
      this.router.navigate(['/dashboard/advertisement_material/media', id]);
    }
  }

  resetadvertisingId(navigate: boolean = true) {
    this.advertisingId = '';
    this.platformId = '';
    if (navigate) {
      this.router.navigate(['/dashboard/advertisement_material/media']);
    }
  }

  // async getAdvertisingList() {
  //   // this.loadingState = true;
  //   // this.users.getUsers(this.filterData).subscribe({
  //   //   next: (data) => {
  //   //     this.listData = data.content.map((user: any) => ({
  //   //       id: user.id,
  //   //       name: user.company_name ?? user.department_name ?? user.name,
  //   //       email: user.email,
  //   //       user_type_name: user.user_type_name,
  //   //       status: user.status,
  //   //     }));
  //   //     this.tableProperties.total = data.totalElements || this.listData.length;
  //   //     this.loadingState = false;
  //   //   },
  //   //   error: (err) => {
  //   //     console.error('Error:', err);
  //   //     this.loadingState = false;
  //   //   },
  //   // });

  //   let adsData = this.advertising.getScriptTvDummy();

  //   this.listData = adsData.content.map((data: any) => ({
  //     id: data.id,
  //     number: data.number,
  //     agencyName: data.agencyName,
  //     applicationType: data.applicationType,
  //     applicationDate: data.applicationDate,
  //     status: data.statusDesc,
  //   }));

  //   this.tableProperties.total = adsData.totalRecords;
  // }

getAdvertisingList() {
  this.advertising.getDigitalMaterials().subscribe({
    next: (adsData: any) => {
      const list = adsData?.data?.data || []; 
      this.listData = list.map((data: any) => ({
        id: data.id,
        number: data.application_no,
        agencyName: data.client_name || data.client?.name,
        applicationType: data.application_type,
        applicationDate: data.application_date || '-',
        status: data.status,
        platformId: data.platform_id
      }));

      // Total records
      this.tableProperties.total = adsData?.data?.total || this.listData.length;

      console.log('Mapped TV list:', this.listData);
    },
    error: (err: any) => {
      console.error('Error fetching TV advertising list', err);
    }
  });
}


  onTableQueryParamsChange(params: NzTableQueryParams) {
    // Handle pagination
    this.filterData.pageNumber = params.pageIndex;
    this.filterData.pageSize = params.pageSize;

    // Handle sorting
    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.sortBy = sort.key;
      this.filterData.sortDir = sort.value === 'ascend' ? 'asc' : 'desc';
    }

    // Handle filters
    const filters: { [key: string]: any[] } = {};
    params.filter.forEach((item: any) => {
      if (item.value && item.value.length > 0) {
        filters[item.key] = item.value;
      }
    });
    this.filterData.filters = filters;

    this.getAdvertisingList(); // Call your API with the updated filterData
  }

  onTableSearchChange(keyword: string) {
    this.filterData.keywords = keyword;
    this.filterData.pageNumber = 1; // Reset to first page on search
    this.getAdvertisingList(); // Call your API with the updated filterData
  }

goNextStep() {
  if (this.step < 3) {
    this.step++;
    this.stepsConfig.currentStep = this.step - 1;
    this.updateStepStatus(this.step);
  }
}

goPreviousStep() {
  if (this.step > 1) {
    this.step--;
    this.stepsConfig.currentStep = this.step - 1;
    this.updateStepStatus(this.step);
  }
}

onStepChange(newStep: number): void {
  this.step = newStep;
  this.stepsConfig.currentStep = newStep - 1;
  this.updateStepStatus(this.step);
}

  goToApplyPage() {
    this.router.navigate(['/dashboard/advertisement_material/media/1']);
  }

}
