import { Component, Input } from '@angular/core';
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../../components/list-table/list-table.component';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { filter } from 'rxjs';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { FilePreviewComponent } from '../../../../components/file-preview/file-preview.component';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NoteCreditDebitApiService } from '../../../../services/note-credit-debit-api/note-credit-debit-api.service';
import { AdvertisingApiService } from '../../../../services/advertisingApi/advertising-api.service';
@Component({
  selector: 'app-reminder',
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
    NzRadioModule,
    FilePreviewComponent,
    NzDescriptionsModule,
    NzToolTipModule,
  ],
  templateUrl: './reminder.component.html',
  styleUrl: './reminder.component.scss'
})
export class ReminderComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private modal: NzModalService,
    private image: NzImageService,
    private noteCreditDebitApi: NoteCreditDebitApiService,
    private advertisingApi: AdvertisingApiService

  ) { }

  filters = {
    bulan: '',
    noKlien: '',
    namaKlien: '',
    saluran: ''
  };

  bulanOptions = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei'];
  noKlienOptions = ['1', '2', '3', '4', '5', '6'];
  namaKlienOptions = ['Media Kreatif Sdn.Bhd', 'Healthy Fit Sdn.Bhd', 'D\'bakery'];
  saluranOptions = ['AI FM', 'TV 3', 'Klasik FM', 'TV 1', 'TV OKey'];

  resetFilters() {
    this.filters = { bulan: '', noKlien: '', namaKlien: '', saluran: '' };
  }



  showform = true;

  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal = false;

  role: any = 'client';
  @Input() roleId: any = localStorage.getItem('user_role');
  userId: any = '';
  usersList: any = [];
  tableHeaders: any[] = [];

  listGroup: { value: number | null, label: string }[] = [
    {
      value: null,
      label: 'Semua'
    },
    {
      value: 1,
      label: 'Menunggu kelulusan'
    },
    {
      value: 2,
      label: 'Kemaskini'
    },
    {
      value: 3,
      label: 'Kuiri'
    },
    {
      value: 4,
      label: 'Lulus'
    },
    {
      value: 5,
      label: 'Hapus'
    }
  ];

  selectedGroup: number | null = null;

  initializeTableHeaders() {
    if (this.roleId === 'admin') {
      this.tableHeaders = [
        { title: 'No.', key: 'No', sortable: false, filterable: false, },
        { title: 'No.Resit', key: 'No_Result', sortable: false, filterable: false, },
        { title: 'Tarikh Resit', key: 'Tarikh_Resit', sortable: false, filterable: false, },
        { title: 'Kod klien / Agensi', key: 'KodKlienAgensi', sortable: true, filterable: true, },
        { title: 'Nama Klien / Agensi', key: 'NamaKlienAgensi', sortable: false, filterable: true, },
        { title: 'Jumlah Dokumen', key: 'Jumlah_Dokumen', sortable: true, filterable: false, },
        { title: 'Jumlah Bayaran', key: 'Jumlah_Bayaran', sortable: true, filterable: false, },
        { title: 'No.Rujukan', key: 'No_Rujukan', sortable: true, filterable: false, },
        { title: 'Tarikh Rujukan', key: 'Tarikh_Rujukan', sortable: true, filterable: false, },
        { title: 'Status', key: 'Status_Resit', sortable: false, filterable: true, chips: true }
      ];
    } else if (this.roleId != 'admin') {
      this.tableHeaders = [
        { title: 'No.', key: 'No', sortable: false, filterable: false, },
        { title: 'No.Dokumen', key: 'No_Result', sortable: false, filterable: false, },
        { title: 'Tarikh', key: 'Tarikh_Resit', sortable: false, filterable: false, },
        { title: 'Jenis Dokumen', key: 'KodKlienAgensi', sortable: true, filterable: true, },
        { title: 'Saluran', key: 'NamaKlienAgensi', sortable: false, filterable: true, },
        { title: 'Bulan Siaran', key: 'Jumlah_Dokumen', sortable: true, filterable: false, },
        { title: 'Jumlah Invois', key: 'Jumlah_Bayaran', sortable: true, filterable: false, },
        { title: 'Thuggakan', key: 'No_Rujukan', sortable: true, filterable: false, },
        { title: 'Status', key: 'Status_Resit', sortable: false, filterable: true, chips: true }
      ];
    }
  }


  listData: any = [];
  listData1: any = [];



  rowActions = [
    {
      label: 'Cipta Resit',
      icon: 'file-text',
      callback: (row: any) => { this.showRessitForm(row); console.log("Cipta Resit clicked", row); this.showInvoiceDetails(row); }
    },
  ];

  showInvoiceDetails(row: any) {
    this.userId = row.NoInvois;
    this.formData = {
      No_resit: row.No_Result,
      Tarikh_resit: row.Tarikh_Resit,
      nokillen: row.KodKlienAgensi,
      namaklilen: row.NamaKlienAgensi,
      norujukan: row.No_Rujukan,
      Jumalah: row.Jumlah_Dokumen,
      bulansiaran: row.Bulansiaran,
    };
  }

  showRessitForm(row: any) {
    const id = row?.No ?? row?.Nonotakreditdepit ?? null;
    if (id === null || id === undefined) {
      console.warn('showRessitForm: no id found on row', row);
      return;
    }
    this.showInvoiceDetails(row); // still update local state if needed
    this.router.navigate(
      ['/dashboard/advertisement_revenue/resitmanual', id],
      { state: { data: row } }
    );
  }

  showFilterModal = false;





  tableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: true,
    customButtons: this.getCustomButtons(),
    chipsColor: {
      Status_Resit: {
        'Terima Bayaran': '#f73b3bff',
      },
    },
    chipsBackground: {
      Status_Resit: {
        'Terima Bayaran': '#f8e8e8ff',
      },
    },
    total: 0,
  };


  tableProperties1: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: false,
    total: 0,
  };
  // 🔹 Filter Data
  filterData = {
    keywords: '',
    sortBy: 'created_at',
    sortDir: 'desc',
    pageSize: 5,
    pageNumber: 1,
    filters: {
      bulanSiaran: null,
      noKlienAgensi: '',
      namaKlienAgensi: null,
      channel: null,
      Status: [] as number[] | null,
    },
  };



  total = this.listData.length;
  loadingState = false;
  defaultSort = undefined;

  // ✅ Set User
  setUserId(id: any, navigate = true) {
    this.userId = id;
    if (navigate) {
      this.router.navigate(['/dashboard/note-credit-debit', id]);
    }
  }

  // ✅ Reset User
  resetUserId(navigate = true) {
    this.userId = '';
    if (navigate) {
      this.router.navigate(['/dashboard/note-credit-debit']);
    }
  }

  // ✅ Reset Filters

  filterForm!: FormGroup;
  originalListData: any = [];

  showpaymentInformationClient(row: any = null) {
    // If no row is provided (like when clicking 'Cipta Resit Manual'),
    // just navigate directly without requiring an ID
    if (!row) {
      this.router.navigate(['/dashboard/advertisement_revenue/maklumat-bayaran']);
      return;
    }

    const id = row?.No ?? row?.Nonotakreditdepit ?? 0;

    this.showInvoiceDetails(row);
    this.router.navigate(
      ['/dashboard/advertisement_revenue/maklumat-bayaran'],
      { state: { data: row } }
    );
  }
  getCustomButtons() {
    if (this.roleId != 'admin') {
      return [
        {
          label: 'Bayaran Pendiahuluan',
          type: 'primary' as const,
          action: () => {
            this.showpaymentInformationClient();
          },
        }
      ];
    }

    return [
      {
        label: 'Penapis',
        type: 'primary' as const,
        action: () => {
          this.showFilterModal = true;
        },
      },
      {
        label: 'Cipta Resit Manual',
        type: 'primary' as const,
        action: () => {
          console.log("Cipta Resit Manual clicked")
        },
      }
    ];
  }

  ngOnInit(): void {
    this.initializeTableHeaders();
    const dummy = this.advertisingApi.getPackageListDummyremainder();
    this.listData = dummy.content;
    this.tableProperties.total = dummy.totalRecords;
    // this.getAdvertisingList();
  }

  // ✅ Table Params Change
  onTableQueryParamsChange(params: NzTableQueryParams) {
    this.filterData.pageNumber = params.pageIndex;
    this.filterData.pageSize = params.pageSize;

    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.sortBy = sort.key;
      this.filterData.sortDir = sort.value === 'ascend' ? 'asc' : 'desc';
    }
  }

  onGroupChange(value: number | null) {
    this.filterData.filters = {
      ...this.filterData.filters, // keep existing filters
      Status: value !== null ? [value] : []
    };


  }

  onTableSearchChange(keyword: string) {
    if (this.roleId === 'admin') {
      this.filterData.keywords = keyword;
      this.filterData.pageNumber = 1;
    }
  }





}



