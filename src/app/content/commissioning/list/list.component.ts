import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../components/list-table/list-table.component';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { UsersApiService } from '../../../services/usersApi/users-api.service';
import { VerificationFormComponent } from '../verification-form/verification-form.component';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { CommissioningApiService } from '../../../services/commissioningApi/commissioning-api.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
    VerificationFormComponent,
    NzRadioModule
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent {
  constructor(
    private route: ActivatedRoute,    
    private router: Router,
    private commissioning: CommissioningApiService,
    private message: NzMessageService,
    private datePipe: DatePipe

  ) {
  }

  private searchTimeout: any;
  roleId = localStorage.getItem('user_role') // 1: Admin, 2: Client, 3: Staff
  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  listGroup: string[] = ['Status Permohonan', 'Status Dokumen Pentauliahan'];
  selectedGroup: string = 'Status Permohonan';

  userId: any = '';
  usersList: any = [];

  listData: any = [];
  statusList: any = [];
  documentList: any = [];

  tableHeaders: TableHeader[] = [
  ];

  statusHeaders: TableHeader[] = [
    {
      title: 'No.',
      key: 'id',      
      width: '50px',
      filterable: false,
      sortable: false,      
    },
    {
      title: 'Jenis Pentauliahan',
      key: 'application_type',      
      filterOptions: [
        { text: 'Baharu', value: 'new' },
        { text: 'Pembaharuan', value: 'renew' },
      ]
    },
    {
      title: 'Tarikh Permohonan',
      key: 'date_of_applying',
      sortable: false,
    },
    {
      title: 'Status',
      width: '150px',
      key: 'status',
      sortable: false,
      filterable: false,
      filterOptions: [
        { text: 'Simpan', value: '1' },
        { text: 'Dalam Semakan', value: '2' },
        { text: 'Kemaskini', value: '3' },
        { text: 'Lulus', value: '4' },
        { text: 'Hantar', value: '5' },
        { text: 'Kuiri', value: '6' },
      ],
      chips: true,
    },
  ]

  documentHeaders: TableHeader[] = [
    // Ungrouped columns
    {
      title: 'Kod',
      key: 'kod',
      sortable: true,
      width: '80px',
      textAlign: 'center'
    },
    {
      title: 'Nama Agensi',
      key: 'agency_name',
      sortable: true,
    },
    // Status Pentauliahan group
    {
      title: 'No. Sijil',
      key: 'certificate_number',
      sortable: true,
      group: 'Status Pentauliahan',
      textAlign: 'center'
    },
    {
      title: 'Tempoh Pentauliahan',
      key: 'commissioning_period',
      sortable: true,
      group: 'Status Pentauliahan',
      textAlign: 'center'
    },
    {
      title: 'Status',
      key: 'commissioning_status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { text: 'Bertauliah', value: 'Bertauliah' },
        { text: 'Dalam Proses', value: 'Dalam Proses' },
        { text: 'Tamat Tempoh', value: 'Tamat Tempoh' }
      ],
      group: 'Status Pentauliahan',
      textAlign: 'center',
      chips: true
    },

    // Jaminan Bank group
    {
      title: 'Jumlah (RM)',
      key: 'bg_total',
      sortable: true,
      group: 'Jaminan Bank',
      textAlign: 'right'
    },
    {
      title: 'Tempoh',
      key: 'bg_period',
      sortable: true,
      group: 'Jaminan Bank',
      textAlign: 'center'
    },
    {
      title: 'Status',
      key: 'bg_status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { text: 'Aktif', value: 'Aktif' },
        { text: 'Dalam Proses', value: 'Dalam Proses' },
        { text: 'Tamat Tempoh', value: 'Tamat Tempoh' }
      ],
      group: 'Jaminan Bank',
      textAlign: 'center',
      chips: true
    },
    {
      title: 'Tarikh Tuntutan',
      key: 'claim_date',
      sortable: true,
      group: 'Jaminan Bank',
      textAlign: 'center'
    },

    // Sijil MOF group
    {
      title: 'Tempoh Sah',
      key: 'mof_valid_period',
      sortable: true,
      group: 'Sijil MOF',
      textAlign: 'center'
    },
    {
      title: 'Status',
      key: 'mof_status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { text: 'Aktif', value: 'Aktif' },
        { text: 'Tamat Tempoh', value: 'Tamat Tempoh' }
      ],
      group: 'Sijil MOF',
      textAlign: 'center',
      chips: true
    },

    // Sijil Pendaftaran Perniagaan (Form D) group
    {
      title: 'Tarikh Tamat',
      key: 'business_end_date',
      sortable: true,
      group: 'Sijil Pendaftaran Perniagaan (Form D)',
      textAlign: 'center'
    },
    {
      title: 'Status',
      key: 'form_d_mof_status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { text: 'Aktif', value: 'Aktif' },
        { text: 'Dalam Proses', value: 'Dalam Proses' },
        { text: 'Tamat Tempoh', value: 'Tamat Tempoh' }
      ],
      group: 'Sijil Pendaftaran Perniagaan (Form D)',
      textAlign: 'center',
      chips: true
    },

    {
      title: 'Status SST',
      key: 'sst_status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { text: 'Ada', value: 'Ada' },
        { text: 'Tiada', value: 'Tiada' }
      ],
      textAlign: 'center',
      chips: true
    }
  ];

  rowActions: any = [
  ];

  tableProperties: any;

  statusTableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: true,
    chipsColor: {
      status: {
        'Simpan': '#477DBB',
        'Dalam Semakan': '#F7BE13',
        'Kemaskini': '#7a2eddff',
        'Lulus': '#1C6552',
        'Hantar': '#e05fcfff',
        'Kuiri': '#F7BE13',
        'Draf' : '#ffff',
        'Semak': '#FF8C00'
      },
    },
    chipsBackground: {
      status: {
        'Simpan': '#D6E1EF',
        'Dalam Semakan': '#FFF7DE',
        'Kemaskini': '#f3dbf7ff',
        'Lulus': '#E1F8EE',
        'Hantar': '#efd6e9ff',
        'Kuiri': '#f8f4d3ff',
        'Draf' : '#d76363',
        'Semak': '#fae8d2ff'
      },
    },
    total: 0,
  };

  documentTableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: true,
    chipsColor: {
      commissioning_status: {
        'Bertauliah': '#1C6552',
        'Dalam Proses': '#F7BE13',
        'Tamat Tempoh': '#DC3545'
      },
      bg_status: {
        'Aktif': '#1C6552',
        'Dalam Proses': '#F7BE13',
        'Tamat Tempoh': '#DC3545'
      },
      mof_status: {
        'Aktif': '#1C6552',
        'Tamat Tempoh': '#DC3545'
      },
      form_d_mof_status: {
        'Aktif': '#1C6552',
        'Dalam Proses': '#F7BE13',
        'Tamat Tempoh': '#DC3545'
      },
      sst_status: {
        'Ada': '#1C6552',
        'Tiada': '#DC3545'
      }
    },
    chipsBackground: {
      commissioning_status: {
        'Bertauliah': '#E1F8EE',
        'Dalam Proses': '#FFF7DE',
        'Tamat Tempoh': '#F8D7DA'
      },
      bg_status: {
        'Aktif': '#E1F8EE',
        'Dalam Proses': '#FFF7DE',
        'Tamat Tempoh': '#F8D7DA'
      },
      mof_status: {
        'Aktif': '#E1F8EE',
        'Tamat Tempoh': '#F8D7DA'
      },
      form_d_mof_status: {
        'Aktif': '#E1F8EE',
        'Dalam Proses': '#FFF7DE',
        'Tamat Tempoh': '#F8D7DA'
      },
      sst_status: {
        'Ada': '#E1F8EE',
        'Tiada': '#F8D7DA'
      }
    },
    total: 3
  };

  filterData = {
    search: '',
    status: '',
    sortDir: 'asc',
    limit: 10,
    offset: 1,
    filters: {},
  };

  total = this.listData.length;
  loadingState = false;
  defaultSort = undefined;
  service = undefined;

  async ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const userId = params.get('userId');
      if (userId) {
        this.setUserId(userId, false); // don't navigate again if already on this route
      } else {
        this.resetUserId(false);
      }
    });
    const params = this.buildApiParams();
    this.getStatusList(params);
    this.getDocumentList();
  }

  setUserId(id: any, navigate: boolean = true, application_type: any = 'new', status: any = '') {
    this.userId = id;
    if (navigate) {
      if(application_type === 'new' && status != 'Lulus'){
        this.router.navigate(['/dashboard/commissioning/new', id]);
      }else{
        this.router.navigate(['/dashboard/commissioning/renew', id]);
      }
    }
  }

  resetUserId(navigate: boolean = true) {
    this.userId = '';
    if (navigate) {
      this.router.navigate(['/dashboard/commissioning/new']);
    }
  }

  async getStatusList(params: any) {
    this.loadingState = true;

    this.rowActions = [
      {
        label: 'Lihat',
        icon: 'eye',
        callback: (row: any) => {debugger; this.setUserId(row.id, true, row.application_type, row.status)},
      },
    ]  

    await this.commissioning.getCommissionings(params).subscribe({
      next:(res)=>{
        console.log(res.data);
        this.statusList =this.mapdateValue(res.data) 
        
        this.statusTableProperties.total = res?.total;
      }, error: (err) => {
        this.message.error('Permohonan gagal dihantar. Sila cuba lagi.');
      },
    })

    this.loadingState = false;
  }

  mapdateValue(data:any[]){
      return data.map((user: any) => ({
          id: user.id,
          application_type:  user.application_type,
          status :this.getStatusClassNames(user.status) ,          
          date_of_applying: this.datePipe.transform(user.date_of_applying,'dd/MM/yyyy'),          
        }));
  }

  async getDocumentList() {
    this.loadingState = true;

    this.rowActions = []

    this.documentList = [
      {
        kod: '111',
        agency_name: 'UA ADVERTISING SDN. BHD.',
        certificate_number: '1004/2024',
        commissioning_period: '01/01/2025 - 31/12/2025',
        commissioning_status: 'Bertauliah',
        bg_total: '50,000',
        bg_period: '01/01/2025 - 31/12/2025',
        bg_status: 'Aktif',
        claim_date: '31/03/2026',
        mof_valid_period: '31/10/2022 - 16/01/2026',
        mof_status: 'Aktif',
        business_end_date: '31/10/2025',
        form_d_mof_status: 'Aktif',
        sst_status: 'Ada',
      },
      {
        kod: '2222',
        agency_name: 'DIGITAL MARKETING SOLUTIONS SDN. BHD.',
        certificate_number: '2105/2024',
        commissioning_period: '15/02/2025 - 14/02/2026',
        commissioning_status: 'Dalam Proses',
        bg_total: '75,000',
        bg_period: '15/02/2025 - 14/02/2026',
        bg_status: 'Dalam Proses',
        claim_date: '30/04/2027',
        mof_valid_period: '22/08/2023 - 21/08/2026',
        mof_status: 'Aktif',
        business_end_date: '15/05/2026',
        form_d_mof_status: 'Dalam Proses',
        sst_status: 'Tiada',
      },
      {
        kod: '3333',
        agency_name: 'CREATIVE MEDIA ENTERPRISE',
        certificate_number: '3207/2024',
        commissioning_period: '01/03/2025 - 28/02/2026',
        commissioning_status: 'Tamat Tempoh',
        bg_total: '30,000',
        bg_period: '01/03/2025 - 28/02/2026',
        bg_status: 'Tamat Tempoh',
        claim_date: '15/06/2027',
        mof_valid_period: '10/12/2021 - 09/12/2024',
        mof_status: 'Tamat Tempoh',
        business_end_date: '28/02/2026',
        form_d_mof_status: 'Tamat Tempoh',
        sst_status: 'Ada',
      }
    ];

    this.loadingState = false;
  }

  getStatusClassNames(statusId: any) {
    switch (statusId) {
      case 'save':
        return 'Simpan';
      case 'under-review':
        return 'Dalam Semakan';
      case 'update':
      case 'approver_update':
        return 'Kemaskini';
      case 'passed':
      case 'approver_pass':
        return 'Lulus';
      case 'approved':
        return 'Hantar';
      case 'query':
      case 'provider_query':  
        return 'Kuiri';
      case 'draft':
        return 'Draf';
      case 'user_save':
        return 'Simpan';
      case 'user_send':
      case 'provider_send':
      case 'approver_send':  
        return 'Hantar';
      case 'provider_check':
      case 'approver_check':  
        return 'Semak';      
      default:        
        return '';
    }
  }

  onStatusQueryParamsChange(params: NzTableQueryParams) {
    // Handle pagination
    this.filterData.offset = params.pageIndex;
    this.filterData.limit = params.pageSize;

    // Handle sorting
    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.status = sort.key;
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
    console.log('onStatusQueryParamsChange', this.filterData)

    const params1 = this.buildApiParams();
    this.getStatusList(params1); // Call your API with the updated filterData
  }

  onStatusSearchChange(keyword: string) {
  // Clear previous timeout
  if (this.searchTimeout) {
    clearTimeout(this.searchTimeout);
  }

  
  // Set new timeout
  this.searchTimeout = setTimeout(() => {
    this.filterData.search = keyword;
    this.filterData.offset = 1;
    console.log('onStatusSearchChange', this.filterData);
    const params = this.buildApiParams();
    this.getStatusList(params); // Make sure this triggers the API call
  }, 300); // 300ms delay
}
  buildApiParams(): any {
    const params: any = {
      limit: this.filterData.limit,
      offset: this.filterData.offset,
    };

    // Always include search keyword if it exists
    if (this.filterData.search && this.filterData.search.trim() !== '') {
      params.search = this.filterData.search.trim();
    }

    console.log('Built API Params:', params);
    return params;
  }
  onDocumentQueryParamsChange(params: NzTableQueryParams) {
    // Handle pagination
    this.filterData.offset = params.pageIndex;
    this.filterData.limit = params.pageSize;

    // Handle sorting
    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.status = sort.key;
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

    console.log('onDocumentQueryParamsChange', this.filterData)
    this.getDocumentList(); // Call your API with the updated filterData
  }

  onDocumentSearchChange(keyword: string) {
    this.filterData.search = keyword;
    this.filterData.offset = 1; // Reset to first page on search
    console.log('onDocumentSearchChange', this.filterData)
    this.getDocumentList(); // Call your API with the updated filterData
  }
}
