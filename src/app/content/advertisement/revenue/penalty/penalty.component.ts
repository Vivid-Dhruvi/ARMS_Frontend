import { CommonModule } from '@angular/common';
import { Component, Input, input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { ListTableComponent } from '../../../../components/list-table/list-table.component';
import { SeniorPenalityService } from '../../../../services/senior-penality/senior-penality.service';
import { filter } from 'rxjs';
import {  TableHeader } from '../../../../components/list-table/list-table.component'; 

// Interfaces for main table
export interface PenaltyData {
  No: number;
  No_Penaliti: string;
  Tarikh_Penalti: string;
  No_Invois: string;
  Tarikh_Invois: string;
  Jumlah_Penalti: number;
  Jenis_Penalti: string;
  Status: 'Belum Bayar' | 'Selesai';
}

// Interfaces for child table
export interface ProformaData {
  no: number;
  invoice_no: string;
  invoice_date: string;
  amount: string;
  is_paid: string;
  amount_of_arrear: string;
  Surat_Peringatan: string;
}

export interface TableProperties {
  showPagination: boolean;
  pageIndex: number;
  pageSize: number;
  bordered: boolean;
  searchable?: boolean;
  customButtons?: {
    label: string;
    type: 'primary' | 'default';
    // action:() => Void;
    action: () => void;
  }[];
  chipsColor?: { [key: string]: { [status: string]: string } };
  chipsBackground?: { [key: string]: { [status: string]: string } };
  total: number;
}

// Filter interface
export interface FilterData {
  keywords: string;
  sortBy: string;
  sortDir: 'asc' | 'desc';
  pageSize: number;
  pageNumber: number;
  filters: { [key: string]: any[] };
}

@Component({
  selector: 'app-penalty',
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
    NzDescriptionsModule
  ],
  templateUrl: './penalty.component.html',
  styleUrls: ['./penalty.component.scss']
})
export class PenaltyComponent implements OnInit {
  @Input() roleId: any = localStorage.getItem('user_role');
  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  role: any = 'client';
  performaInvoisId: any = '';
  usersList: any = [];
  listData: PenaltyData[] = [];
  proformaListData: ProformaData[] = [];
  totalOutstanding: number = 0;
  tableHeaders: TableHeader[] = [];

  // 🔹 Full headers for other roles
  tableHeadersFull: TableHeader[] = [
   
    { title: 'No', key: 'No', sortable: true, filterable: false },
    { title: 'No.Penaliti', key: 'No_Penaliti', sortable: true, filterable: false, link: true, linkKey:'No_Penaliti' },
    { title: 'Tarikh Penalti', key: 'Tarikh_Penalti', sortable: true, filterable: true },
    { title: 'No.Invois', key: 'No_Invois', sortable: true, filterable: true, link: true, linkKey:'No_Invois' },
    { title: 'Tarikh.Invois', key: 'Tarikh_Invois', sortable: true, filterable: false },
    { title: 'Jumlah Penalti', key: 'Jumlah_Penalti', sortable: true, filterable: false },
    { title: 'Jenis Penalti', key: 'Jenis_Penalti', sortable: true, filterable: false, link: true, linkKey:'Jenis_Penalti' },
    { title: 'Status', key: 'Status', sortable: true, filterable: false, chips: true },
  ];

  // 🔹 Approver-only columns
  tableHeadersApprover: TableHeader[] = [
    
    { title: 'No', key: 'No', sortable: true, filterable: false },
    { title: 'No.Penaliti', key: 'No_Penaliti', sortable: true, filterable: false, link: true, linkKey:'No_Penaliti' },
    { title: 'Tarikh Penalti', key: 'Tarikh_Penalti', sortable: true, filterable: true },
    { title: 'No.Invois', key: 'No_Invois', sortable: true, filterable: true, link: true, linkKey:'No_Invois' },
    { title: 'Tarikh.Invois', key: 'Tarikh_Invois', sortable: true, filterable: false },
    { title: 'Kodi Klien/Agensi', key: 'Kod_Klien_Agensi', sortable: true, filterable: false },
    { title: 'Nama Klien/Agensi', key: 'Nama_Klien_Agensi', sortable: true, filterable: false },
    { title: 'Jumlah Penalti', key: 'Jumlah_Penalti', sortable: true, filterable: false },
    { title: 'Jenis Penalti', key: 'Jenis_Penalti', sortable: true, filterable: false, link: true, linkKey:'Jenis_Penalti' },
    { title: 'Status', key: 'Status', sortable: true, filterable: false, chips: true },
  ];

  // 🔹 Active header set used by template

  proformatableHeaders: TableHeader[] = [
    { title: 'No', key: 'no', sortable: true, filterable: false },
    { title: 'No.Invois', key: 'invoice_no', sortable: true, filterable: false, link: true, linkKey: 'No_Invois' },
    { title: 'Tarikh Invois', key: 'invoice_date', sortable: true, filterable: false },
    { title: 'Jumlah_Invois', key: 'amount', sortable: true, filterable: false },
    { title: 'Jumlah_Dibayar', key: 'is_paid', sortable: true, filterable: false },
    { title: 'Jumlah_Tunggakan', key: 'amount_of_arrear', sortable: true, filterable: false },
    { title: 'Surat_Peringatan', key: 'amount_of_arrear', sortable: true, filterable: false, link: true, linkKey:'Surat_Peringatan' },
  ];

  filters = {
    bulan: '',
    noKlien: '',
    namaKlien: '',
    saluran: ''
  };

  bulanOptions = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei'];
  noKlienOptions = ['1', '2', '3','4','5','6'];
  namaKlienOptions = ['Media Kreatif Sdn.Bhd', 'Healthy Fit Sdn.Bhd', 'D\'bakery'];
  saluranOptions = ['AI FM', 'TV 3', 'Klasik FM', 'TV 1','TV OKey'];

  resetFilters() {
    this.filters = { bulan: '', noKlien: '', namaKlien: '', saluran: '' };
  }

  rowActions = [
    {
      label: 'Lihat',
      icon: 'eye',
      callback: (row: any) => this.performainvoiceId(row.id),
    },
  ];

  showFilterModal = false;

  tableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: false,
    customButtons: [],
    chipsColor: {
      Status: {
        'Belum Bayar': '#DC3545',
        'Selesai': '#1C6552',
      },
    },
    chipsBackground: {
      Status: {
        'Belum Bayar': '#F8D7DA',
        'Selesai': '#E1F8EE',
      },
    },
    total: 0
  };

  proformatabelProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 5,
    bordered: true,
    total: 0,
  };

  filterData: FilterData = {
    keywords: '',
    sortBy: 'created_at',
    sortDir: 'desc',
    pageSize: 5,
    pageNumber: 1,
    filters: {},
  };

  total = 0;
  loadingState = false;
  defaultSort = undefined;
  service = undefined;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private Proforma: SeniorPenalityService,
    private modal: NzModalService,
    private image: NzImageService
  ) { }

  async ngOnInit() {
    this.role = this.route.snapshot.queryParamMap.get('role');
    if (this.roleId != 'agency') {
      this.tableHeaders = this.tableHeadersApprover;
      this.tableProperties.searchable = true;
      this.tableProperties.customButtons = [
        {
          label: 'Penapis', type: 'primary', action: () => {
            console.log("filter clicked")
            this.showFilterModal = true;
            this.addMedia();
          },
        },
      ];
    } else {
      this.tableHeaders = this.tableHeadersFull;
    }

     this.getpenalty();

    this.route.paramMap.subscribe(params => {
      const performaInvoisId = params.get('id');
      if (performaInvoisId) {
        this.performainvoiceId(performaInvoisId, false);
      } else {
        this.resetperformainvoiceId(false);
      }
    });
  }

  // performainvoiceId(id: any, navigate: boolean = true) {
  //   this.performaInvoisId = id;
  //   if (id) {
  //     this.loadingState = true;
  //     this.Proforma.getApplicantData(id).subscribe({
  //       next: (response: any) => {
  //         if (response.success) {
  //           this.formData = response.data;
  //         }
  //         this.loadingState = false;
  //       },
  //       error: (err) => {
  //         console.error('Error fetching penalty details:', err);
  //         this.loadingState = false;
  //       }
  //     });
  //   }
  //   if (navigate) {
  //     this.router.navigate(['/dashboard/advertisement_revenue/penalty', id]);
  //   }
  // }
performainvoiceId(id: number | string, navigate: boolean = true): void {
  if (!id) return;

  this.performaInvoisId = id;
    this.loadingState = true;

    this.Proforma.getApplicantData(id).subscribe({
      next: (response: any) => {
      if (response && response.success && response.data) {
        this.formData = response.data as ProformaData;
        this.proformaListData=response?.data?.invoice??[]
      } else {
        console.warn('No valid data found in response:', response);
        this.formData = {} as ProformaData;
        }
        this.loadingState = false;
      },
      error: (err) => {
      console.error('Error fetching Proforma Invoice details:', err);
        this.loadingState = false;
      }
    });

  if (navigate) {
    this.router.navigate(['/dashboard/advertisement_revenue/penalty', id]);
  }
}



  resetperformainvoiceId(navigate: boolean = true) {
    this.performaInvoisId = '';
    if (navigate) {
      this.router.navigate(['dashboard/advertisement_revenue/penalty']);
    }
  }

  getpenalty() {
    this.loadingState = true;
    this.Proforma.getlistdata().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.listData = response.data.map((item: any, index: number) => ({
            id: item.id,
            No: index + 1,
            No_Penaliti: item.penalty_no,
            Tarikh_Penalti: item.penalty_date,
            No_Invois: item.invoice_no,
            Tarikh_Invois: item.invoice_date,
            Kod_Klien_Agensi: item.agency?.id || '-',
            Nama_Klien_Agensi: item.agency?.name || '-',
            Jumlah_Penalti: parseFloat(item.amount),
            Jenis_Penalti: item.type_of_penalty,
            Status: item.is_paid ? 'Selesai' : 'Belum Bayar',
          })) as PenaltyData[];
          this.tableProperties.total = response.data.length;
        }
        this.loadingState = false;
      },
      error: (err) => {
        console.error('Error fetching penalties:', err);
        this.listData = [];
        this.loadingState = false;
      }
    });

    // this.proformaListData = this.Proforma.getChildTableListDummy().map((item: any) => ({
    //   ...item,
    //   Surat_Peringatan: item.Surat_Peringatan.toString(),
    // })) as ProformaData[];

    this.totalOutstanding = this.proformaListData.reduce((sum, item) => {
      let amount = parseFloat(
        (item.amount_of_arrear || '0')
          .toString()
          .replace(/[^\d.-]/g, '')
      );
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
  }

  onTableQueryParamsChange(params: NzTableQueryParams) {
    this.filterData.pageNumber = params.pageIndex;
    this.filterData.pageSize = params.pageSize;

    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.sortBy = sort.key;
      this.filterData.sortDir = sort.value === 'ascend' ? 'asc' : 'desc';
    }

    const filters: { [key: string]: any[] } = {};
    params.filter.forEach((item: any) => {
      if (item.value && item.value.length > 0) {
        filters[item.key] = item.value;
      }
    });
    this.filterData.filters = filters;
  }

  addMedia() {
    console.log("addUser");
  }

  onSubmit(type: number) {
    if (type === 5) {
      this.modal.confirm({
        nzTitle: 'Sahkan Kelulusan',
        nzContent: 'Adakah anda pasti semua maklumat lengkap dan ingin meluluskan permohonan ini?',
        nzOnOk: () => {
          console.log('Diluluskan');
          this.router.navigate(['/result/advertisement_material'], {
            queryParams: { resultType: '6' }
          });
        }
      });
    } else if (type === 0) {
      this.modal.confirm({
        nzTitle: 'Tolak Permohonan?',
        nzContent: `
        Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.
        <textarea nz-input id="rejectionReason"
          placeholder="Masukkan sebab tolakan (jika ada)"
          rows="4" style="width: 100%; margin-top: 10px;"></textarea>
      `,
        nzOnOk: () => {
          const textarea = document.getElementById('rejectionReason') as HTMLTextAreaElement;
          const rejectionReason = textarea?.value || '';
          console.log('Ditolak, Sebab:', rejectionReason);

          this.router.navigate(['/result/advertisement_material'], {
            queryParams: { resultType: '5', rejectionReason }
          });
        }
      });
    }
  }

}