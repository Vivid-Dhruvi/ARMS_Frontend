import { Component, OnInit } from '@angular/core';
import { DashboardCardComponent } from './dashboard-card/dashboard-card.component';
import { DashboardCard } from './dashboard-card/dashboard-card.component';
import { CommonModule, DatePipe } from '@angular/common';
import { UsersApiService } from '../../services/usersApi/users-api.service';
import { NzIconModule } from 'ng-zorro-antd/icon';
import {
  ListTableComponent,
  TableHeader,
  TableProperties
} from '../../components/list-table/list-table.component';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notificationsApi/notification.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    ListTableComponent,
    NzIconModule,
    NzRadioModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  Dateformate:any;
  constructor(
    private router: Router,
    private users: UsersApiService,
    private notifications: NotificationService,
    private datePipe :DatePipe
  ) {
    this.user_type = localStorage.getItem('user_type')
  }
  
  user_type: any ;
  name = 'Encik Mohd Faizal';
  role = 'Pegawai Tadbir';
  notificationsList: any = [];

  private _radioValue = 'semua';
  get radioValue() {
    return this._radioValue;
  }
  set radioValue(value: string) {
    this._radioValue = value;
    this.updateTableHeaders();
    this.updateTableData();
  }


  usersList: any = [];
  radioOptions = [
  { label: 'Semua', value: 'semua', allowed: ['admin','government','company','user','agency','approver','rtm'] }, // show for all
  { label: 'Pentauliahan', value: 'pentauliahan', allowed: ['admin','agency','approver'] },
  { label: 'Bahan Iklan', value: 'bahan_iklan', allowed: ['admin','agency','approver'] },
  { label: 'Pakej Iklan', value: 'pakej_iklan', allowed: ['admin','government','company','approver','rtm'] },
  { label: 'Hasil Iklan', value: 'hasil_iklan', allowed: ['admin','agency','government','company','user','approver'] },
  { label: 'Baki Deposit', value: 'baki_deposit', allowed: ['admin','approver'] },
  { label: 'Pelarasan Kredit', value: 'pelarasan_kredit', allowed: ['agency','government','company','user','rtm'] },
];

get visibleRadioOptions() {    
  return this.radioOptions.filter(opt => opt.allowed.includes(this.user_type));
}

  // Define different header sets for each radio option
  private headerConfigs: { [key: string]: TableHeader[] } = {
    semua: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Agensi', key: 'name', sortable: true, filterable: false },      
      { title: 'Kategori Permohonan', key: 'user_type_name', sortable: true, filterable: false },
      { title: 'Jenis Permohonan', key: 'type', sortable: true, filterable: false },
      { title: 'Tarikh Mohon', key: 'createdAt', sortable: true, filterable: false }, // Date      
      {
        title: 'Status',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Active', value: 'active' },
          { text: 'Inactive', value: 'inactive' },
        ],
      },
    ],
    pentauliahan: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Agensi', key: 'company_name', sortable: true, filterable: false },
      { title: 'Jenis Permohonan', key:'type', sortable: true, filterable: false },
      { title: 'Tarikh Mohon', key: 'createdAt', sortable: true, filterable: false },
      {
        title: 'Status Pentauliahan',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Menunggu', value: 'pending' },
          { text: 'Diluluskan', value: 'approved' },
          { text: 'Ditolak', value: 'rejected' },
        ],
      },
    ],
    bahan_iklan: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Agensi', key: 'company_name', sortable: true, filterable: false },
      { title: 'Jenis Permohonan', key: 'user_type_name', sortable: true, filterable: false },
      { title: 'Tarikh Hantar', key: 'createdAt', sortable: true, filterable: false },
      {
        title: 'Status Kelulusan',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Menunggu', value: 'pending' },
          { text: 'Diluluskan', value: 'approved' },
          { text: 'Ditolak', value: 'rejected' },
        ],
      },
    ],
    pakej_iklan: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Klien', key: 'name', sortable: true, filterable: false },
      { title: 'No. Rujukan Surat', key: 'ptj_no', sortable: true, filterable: false },
      { title: 'Tarikh Cipta Pakej', key: 'createdAt', sortable: true, filterable: false },
      {
        title: 'Status',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Aktif', value: 'active' },
          { text: 'Tidak Aktif', value: 'inactive' },
        ],
      },
    ],
    hasil_iklan: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Agensi / Klien', key: 'company_name', sortable: true, filterable: false },
      { title: 'Jenis', key: 'type', sortable: true, filterable: false },
      { title: 'Tarikh Permohonan', key: 'createdAt', sortable: true, filterable: false },
      {
        title: 'Status',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Aktif', value: 'active' },
          { text: 'Tidak Aktif', value: 'inactive' },
        ],
      },
    ],
    baki_deposit: [
      { title: 'No', key: 'id', sortable: true, filterable: false },
      { title: 'Nama Agensi', key: 'company_name', sortable: true, filterable: false },
      { title: 'No. Kontrak', key: 'client_name', sortable: true, filterable: false },
      { title: 'Jumlah Dibayar ', key: 'client_name', sortable: true, filterable: false },
      { title: 'Jumlah Digunakan', key: 'current_balance', sortable: true, filterable: false },
      { title: 'Baki (RM)', key: 'last_updated', sortable: true, filterable: false },
      { title: 'Tarikh Bayaran', key: 'createdAt', sortable: true, filterable: false },
      {
        title: 'Status',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Mencukupi', value: 'sufficient' },
          { text: 'Rendah', value: 'low' },
          { text: 'Kosong', value: 'empty' },
        ],
      },
    ],
    pelarasan_kredit: [
      { title: 'Nama Klien', key: 'client_name', sortable: true, filterable: false },
      { title: 'Jumlah Pelarasan (RM)', key: 'adjustment_amount', sortable: true, filterable: false },
      { title: 'Sebab Pelarasan', key: 'adjustment_reason', sortable: true, filterable: false },
      { title: 'Tarikh Permohonan', key: 'request_date', sortable: true, filterable: false },
      {
        title: 'Status',
        key: 'status',
        sortable: true,
        textAlign: 'center',
        filterable: true,
        chips: true,
        filterOptions: [
          { text: 'Menunggu', value: 'pending' },
          { text: 'Diluluskan', value: 'approved' },
          { text: 'Ditolak', value: 'rejected' },
        ],
      },
    ],
  };

  tableHeaders: TableHeader[] = [];

  listData: any = [];

  rowActions = [
    {
      label: 'Lihat',
      icon: 'eye',
      callback: (row: any) => this.setUserId(row.id),
    },
  ];

  tableProperties: TableProperties = {
    pageIndex: 1,
    pageSize: 5,
    bordered: true,
    searchable: false,
    showPagination: false,
    chipsColor: {
      status: {
        active: 'green',
        inactive: 'red',
      },
      certification_status: {
        pending: 'orange',
        approved: 'green',
        rejected: 'red',
      },
      approval_status: {
        pending: 'orange',
        approved: 'green',
        rejected: 'red',
      },
    },
    total: 0,
  };

  filterData = {
    keywords: '',
    sortBy: 'created_at',
    sortDir: 'desc',
    pageSize: 10,
    pageNumber: 1,
    filters: {},
  };
  total = this.listData.length;
  loadingState = false;
  defaultSort = undefined;
  service = undefined;

  ngOnInit(): void {
    this.updateTableHeaders(); // Initialize headers
    this.getUsersList();
    this.getNotifications();
  }

  private updateTableHeaders(): void {
    this.tableHeaders = this.headerConfigs[this._radioValue] || this.headerConfigs['semua'];
  }

  private updateTableData(): void {
    // Reset filter data when changing radio selection
    this.filterData = {
      ...this.filterData,
      pageNumber: 1,
      filters: {},
    };
    
    // Fetch new data based on the selected radio value
    this.getUsersList();
  }

  async getUsersList() {
    this.loadingState = true;
    
    // Add the current radio selection to filter data
    const requestData = {
      ...this.filterData,
      taskType: this._radioValue
    };

    this.users.getUsers(requestData).subscribe({
      next: (data) => {
        this.listData = this.mapDataBasedOnRadioValue(data.content);
        this.tableProperties.total = data.totalElements || this.listData.length;
        this.loadingState = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.loadingState = false;
      },
    });
  }

  private mapDataBasedOnRadioValue(data: any[]): any[] {
    switch (this._radioValue) {
      case 'pentauliahan':
        return data.map((item: any) => ({
          id: item.id,
          company_name: item.company_name,
          type: item.type,
          createdAt: this.datePipe.transform(item.createdAt,'dd/mm/yyyy'),
          status: item.status,
        }));
      
      case 'bahan_iklan':
        return data.map((item: any) => ({
          id: item.id,
          company_name: item.company_name,
          user_type_name: item.user_type_name,
          createdAt: this.datePipe.transform(item.createdAt,'dd/mm/yyyy'),
          status: item.status,
        }));
      
      case 'pakej_iklan':
        return data.map((item: any) => ({
          id: item.id,
          name: item?.pic?.name,
          ptj_no: item.ptj_no,
          createdAt: this.datePipe.transform(item.createdAt,'dd/mm/yyyy'),
          status: item.status,
        }));
      
      case 'hasil_iklan':
        return data.map((item: any) => ({
          id: item.id,
          company_name: item.company_name ? item.company_name : item?.pic?.name ,
          type: item.user_type_name,
          createdAt: this.datePipe.transform(item.createdAt,'dd/mm/yyyy'),
          status: item.status,
        }));
      
      case 'baki_deposit':
        return data.map((item: any) => ({
          id: item.id,
          company_name : item.company_name,
          client_name: item?.pic?.name,
          current_balance: item.current_balance,
          createdAt: this.datePipe.transform(item.createdAt,'dd/mm/yyyy'),
          status: item.status,
        }));
      
      case 'pelarasan_kredit':
        return data.map((item: any) => ({
          id: item.id,
          client_name: item.client_name,
          adjustment_amount: item.adjustment_amount,
          adjustment_reason: item.adjustment_reason,
          request_date: item.request_date,
          status: item.status,
        }));
      
      default: // 'semua'
        return data.map((user: any) => ({
          id: user.id,
          name:  user.name,
          user_type_name : user.user_type_name,
          type : user.type,
          createdAt: this.datePipe.transform(user.createdAt,'dd/mm/yyyy'),
          task_type: user.task_type || 'N/A',
          status: user.status,
        }));
    }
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

    this.getUsersList(); // Call your API with the updated filterData
  }

  setUserId(id: any, navigate: boolean = true) {
    if (navigate) {
      // Navigate based on the current radio selection
      let route = '/dashboard/user_management/users';
      
      switch (this._radioValue) {
        case 'pentauliahan':
          route = '/dashboard/pentauliahan';
          break;
        case 'bahan_iklan':
          route = '/dashboard/bahan_iklan';
          break;
        case 'pakej_iklan':
          route = '/dashboard/pakej_iklan';
          break;
        case 'hasil_iklan':
          route = '/dashboard/hasil_iklan';
          break;
        case 'baki_deposit':
          route = '/dashboard/baki_deposit';
          break;
        case 'pelarasan_kredit':
          route = '/dashboard/pelarasan_kredit';
          break;
      }
      
      this.router.navigate([route, id]);
    }
  }

  getNotifications() {
    console.log('getNotifications', localStorage.getItem('user_role'))

    this.notificationsList = []

    this.filterData.sortBy = 'created_at'
    this.filterData.sortDir = 'desc'
    this.filterData.filters = {
      "receiver_user_id": localStorage.getItem('userId')
    }

    this.notifications.getNotifications(this.filterData).subscribe({
      next: (response) => {
        this.notificationsList = response.data.map((data: any) => ({
          id: data.id,
          message: data.message,
          url: this.getNotificationURL(data.type, data.sender_user_id),
          status: data.status,
          type: data.type,
          icon: this.getNotificationIcon(data.type),
        }));
      },
      error: (error) => {
        console.error('Error fetching notifications:', error);
      }
    });
  }

  getNotificationIcon(type: string) {
    switch (type) {
      case 'new_user_registration':
        return 'user-add';
      case 'new_application':
        return 'file-add';
      case 'application_status_update':
        return 'check-circle';
      default:
        return 'bell';
    }
  }

  getNotificationURL(type: string, id?: string | number): string {
    let url = '';

    switch (type) {
      case 'new_user_registration':
        url = id ? `/dashboard/user_management/users/${id}` : 'user_management/users';
        break;
      default:
        url = '';
    }

    return url;
  }
}