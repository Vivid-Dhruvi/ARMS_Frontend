import { Component } from '@angular/core';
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
import { ActivatedRoute, Router } from '@angular/router';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { filter } from 'rxjs';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { StepsProperties } from '../../../../components/steps/steps.component';
import { InvoiceapiService } from '../../../../services/invoice-api-service/invoiveapi.service';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzFormModule,
    NzCheckboxModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzDividerModule,
    NzGridModule,
    NzImageModule,
    NzRadioModule,
    ListTableComponent,
    NzDescriptionsModule
  ],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.scss'
})
export class InvoiceComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute,
    private invoiceApiService: InvoiceapiService,
  ) { }

  roleId: any = localStorage.getItem('user_role');
  userTypeId: any = localStorage.getItem('user_type');
  tableHeaders: TableHeader[] = [];
  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;
  showFilterModal: boolean = false;
  listData1: any[] = [];
  listData2: any[] = [];

  // Filter properties
  filters = {
    status: '',
    clientId: '',
    clientName: '',
    startDate: '',
    endDate: ''
  };

  filterOptions: any = {
    clients: [],
    statuses: [
      { value: 'pending', label: 'Pending' },
      { value: 'approved', label: 'Approved' },
      { value: 'paid', label: 'Paid' },
      { value: 'overdue', label: 'Overdue' },
      { value: 'cancelled', label: 'Cancelled' }
    ]
  };




  listGroup: { value: number | null, label: string }[] = [
    { value: null, label: 'Semua' },
    { value: 1, label: 'Telah Bayar' },
    { value: 2, label: 'Belum Bayar' },
  ];

  months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  years = [2024, 2025, 2026];


  selectedGroup: number | null = null;
  invoiceId: any = '';
  listData: any[] = [];
  step: number = 1;
  platformId: any = '';
  contractId: any = '';
  link?: boolean;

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

  rowActions = [
    {
      label: 'Semakan',
      icon: 'eye',
      callback: (row: any) => this.SetUserId(row),
    },
    // {
    //   label: 'Cetak',
    //   icon: 'printer',
    //   callback: (row: any) => this.printProformaInvoice(row),
    // },
  ];

  TabelRoleBased() {
    if (this.roleId === 'agency') {
      this.tableHeaders = [
        { title: 'No', key: 'bill', sortable: false, filterable: false },
        { title: 'No. Invois', key: 'receiptNo', sortable: true, filterable: true },
        { title: 'Tarikh', key: 'contractNo', sortable: true, filterable: true },
        { title: 'Channel', key: 'channel', sortable: true, filterable: true },
        { title: 'Bulan Siaran', key: 'bulanSiaran', sortable: false, filterable: true },
        { title: 'Jumlah Invois', key: 'jumlahInvois', sortable: true, filterable: false },
        { title: 'Tunggakan', key: 'tunggakan', sortable: true, filterable: false },
        { title: 'Status', key: 'status', sortable: true, filterable: false, chips: true },
      ];
    } else if (this.roleId === 'admin') {
      this.tableHeaders = [
        { title: 'No', key: 'bill', sortable: false, filterable: false },
        { title: 'Jenis Media', key: 'receiptNo', sortable: true, filterable: true },
        { title: 'Saluran', key: 'contractNo', sortable: true, filterable: true },
        { title: 'Kod Klien', key: 'channel', sortable: true, filterable: true },
        { title: 'Nama Klien', key: 'bulanSiaran', sortable: false, filterable: true },
        { title: 'Bulan Sairan', key: 'jumlahInvois', sortable: true, filterable: false },
        { title: 'Status', key: 'status', sortable: true, filterable: false, chips: true },
      ];

    }
  }



  tableHeaders1: TableHeader[] = [
    { title: 'No', key: 'No', sortable: true, filterable: false },
    { title: 'Nama Klien', key: 'NamaKlien', sortable: true, filterable: false, link: true, linkKey: 'NamaKlien' },
    { title: 'Tarikh Kontrak', key: 'TarikhKontrak', sortable: true, filterable: false },
    { title: 'Tempoh Kontrak', key: 'TempohKontrak', sortable: true, filterable: false },
    { title: 'Jumlah Kontrak', key: 'JumlahKontrak', sortable: true, filterable: false },
    { title: 'Tempoh Proforma', key: 'TempohProforma', sortable: true, filterable: false },
    { title: 'Jumlah Bulan', key: 'JumlahBulan', sortable: true, filterable: false },
    { title: 'Tindakan', key: 'Tindakan', sortable: true, filterable: false },
  ];

  tableHeader2: TableHeader[] = [
    { title: 'No', key: 'No', sortable: true, filterable: false },
    { title: 'No.Kontrak', key: 'NoKontrak', sortable: true, filterable: false },
    { title: 'Zon', key: 'Zon', sortable: true, filterable: false },
    { title: 'Saat', key: 'Saat', sortable: true, filterable: false },
    { title: 'Amaun', key: 'Amaun', sortable: true, filterable: false },
  ];

  tableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: true,
    customButtons: [
      {
        label: 'Penapis',
        type: 'default',
        action: () => this.showFilterModal = true,
      },
    ],
    chipsColor: {
      status: {
        'pending': '#FF8C00',
        'approved': '#1890FF',
        'paid': '#1C6552',
        'overdue': '#DC3545',
        'cancelled': '#6C757D',
        'Belum Bayar': '#DC3545',
        'Telah Bayar': '#1C6552',
      },
    },
    chipsBackground: {
      status: {
        'pending': '#FFF7E6',
        'approved': '#E6F7FF',
        'paid': '#E1F8EE',
        'overdue': '#F8D7DA',
        'cancelled': '#F8F9FA',
        'Belum Bayar': '#F8D7DA',
        'Telah Bayar': '#E1F8EE',
      },
    },
    total: 0
  };

  filterData = {
    keywords: '',
    sortBy: 'status',
    sortDir: 'asc',
    pageSize: 10,
    pageNumber: 1,
    filters: {} as any,
  };


  total = this.listData.length;
  loadingState = false;
  defaultSort = undefined;
  service = undefined;



  goToCreateInvoice() {
    this.router.navigate(['/dashboard/advertisement_revenue/invoice/create']);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-MY', {
      style: 'currency',
      currency: 'MYR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-MY', {
      year: 'numeric',
      month: 'short'
    });
  }

  formatMonth(month: string): string {
    return month;
  }
  printProformaInvoice(row: any) {
    console.log("HI")
  }

  resetFilters() {
    this.filters = {
      status: '',
      clientId: '',
      clientName: '',
      startDate: '',
      endDate: ''
    };
    this.applyFilters();
  }

  applyFilters() {
    // Update filterData with current filter values
    this.filterData.filters = {
      ...this.filterData.filters,
      status: this.filters.status || null,
      client_id: this.filters.clientId || null,
      client_name: this.filters.clientName || null,
      start_date: this.filters.startDate || null,
      end_date: this.filters.endDate || null
    };

    // Reset to first page when applying filters
    this.filterData.pageNumber = 1;
    this.getAdvertisingList();
  }

  onStatusChange() {
    this.applyFilters();
  }

  onClientIdChange() {
    if (this.filters.clientId) {
      this.filters.clientName = '';
    }
    this.applyFilters();
  }

  onClientNameChange() {
    if (this.filters.clientName) {
      this.filters.clientId = '';
    }
    this.applyFilters();
  }

  onDateRangeChange() {
    this.applyFilters();
  }

  onGroupChange(value: number | null) {
    this.filterData.filters = {
      ...this.filterData.filters,
      status: value !== null ? [value] : []
    };

    this.getAdvertisingList();
  }

  async loadFilterOptions() {
    try {
      this.invoiceApiService.getInvoiceFilterOptions().subscribe({
        next: (response: any) => {
          if (response.success) {
            this.filterOptions = response.data || this.filterOptions;
          }
        },
        error: (err) => {
          console.error('Error loading filter options:', err);
          // Keep default filter options
        }
      });
    } catch (error) {
      console.error('Error in loadFilterOptions:', error);
    }
  }

  ngOnInit() {
    this.loadFilterOptions();
    this.getAdvertisingList();
    this.getInvoiceDetailsList();
    this.getClientDetailsList();
    this.TabelRoleBased();
    this.printdoc();
    this.updateStepStatus(this.step);
    this.route.paramMap.subscribe((params) => {
      const advertisingId = params.get('advertisingId');
      if (advertisingId) {
        this.SetUserId(advertisingId);
      } else {
        this.resetUserId(false);
      }
    });
    
    
  }
  printdoc() {
    if (this.roleId === 'agency') {
      this.rowActions.push({
        label: 'Cetak',
        icon: 'printer',
        callback: (row: any) => this.printProformaInvoice(row),
      });
    }
  }
  SetUserId(row: any, navigate = false) {
    this.invoiceId = row.id;
    this.contractId = '';
    this.formData = row;

    if (navigate) {
      this.router.navigate(['/dashboard/invoice', row.id]);
    }
  }


  resetUserId(navigate = true) {
    this.invoiceId = '';
    this.formData = {};
    if (navigate) {
      this.router.navigate(['/dashboard/invoice']);
    }
  }

  onTableSearchChange(keyword: string) {
    this.filterData.keywords = keyword;
    this.filterData.pageNumber = 1;
    this.getAdvertisingList();
  }
  async getAdvertisingList() {
    try {
      // Build query parameters
      const params = new URLSearchParams();

      // Add pagination
      if (this.filterData.pageNumber) {
        params.append('page', this.filterData.pageNumber.toString());
      }
      if (this.filterData.pageSize) {
        params.append('limit', this.filterData.pageSize.toString());
      }

      // Add search
      if (this.filterData.keywords) {
        params.append('search', this.filterData.keywords);
      }

      // Add status filter
      if (this.filterData.filters?.status) {
        params.append('status', this.filterData.filters.status[0]);
      }

      const queryString = params.toString();
      const apiUrl = queryString ? `/invoices?${queryString}` : '/invoices';

      this.invoiceApiService.getInvoice(params).subscribe({
        next: (response: any) => {
          if (response.success) {
            const invoices = response.data || [];
            this.listData = invoices.map((data: any, index: number) => ({
              id: data.id,
              bill: index + 1,
              receiptNo: data.invoice_no || '-',
              contractNo: data.contract_no || '-',
              channel: data.channel || '-',
              bulanSiaran: data.broadcast_month || '-',
              jumlahInvois: data.total_amount ? this.formatCurrency(data.total_amount) : 'RM 0.00',
              status: data.status || 'pending',
              tunggakan: data.outstanding_amount ? this.formatCurrency(data.outstanding_amount) : 'RM 0.00',
              agencycode: data.client?.code || '-',
              agencyName: data.client?.name || '-',
              mediatype: data.media_type?.name || '-',
              month: data.invoice_date ? this.formatDate(data.invoice_date) : '-',
              tindakan: data.due_date ? this.formatDate(data.due_date) : '-'
            }));

            this.tableProperties.total = response.pagination?.total || invoices.length;
          } else {
            this.listData = [];
            this.tableProperties.total = 0;
          }
        },
        error: (err) => {
          console.error('Error fetching invoices:', err);
          this.listData = [];
          this.tableProperties.total = 0;
        }
      });
    } catch (error) {
      console.error('Error in getAdvertisingList:', error);
      // this.loadDummyData();
    }
  }




  setPackageId(id: any, navigate: boolean = true) {
    this.invoiceId = id;
    console.log('setpackageId', this.invoiceId)
    if (navigate) {
      if (['1', '8', '9', '10'].includes(this.userTypeId)) {
        this.router.navigate(['/dashboard/advertisement_package/edit', id]);
      } else if (['2', '3', '4', '5', '6', '7'].includes(this.userTypeId)) {
        this.router.navigate(['/dashboard/advertisement_package/edit', id]);
      } else if (['11'].includes(this.userTypeId)) {
        this.router.navigate(['/dashboard/advertisement_package/receipt', id]);
      }
    }
  }

  onTableQueryParamsChange(params: NzTableQueryParams) {
    console.log('onTableQueryParamsChange', params);
    this.filterData.pageNumber = params.pageIndex;
    this.filterData.pageSize = params.pageSize;
    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.sortBy = sort.key;
      this.filterData.sortDir = sort.value === 'ascend' ? 'asc' : 'desc';
    }
    const filters: { [key: string]: any[] } = { ...this.filterData.filters };

    params.filter.forEach((item: any) => {
      if (item.value && item.value.length > 0) {
        filters[item.key] = item.value;
      } else {
        delete filters[item.key];
      }
    });

    this.filterData.filters = filters;

    this.getAdvertisingList();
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

  async getInvoiceDetailsList() {
    try {
      this.invoiceApiService.getApprovedProformas().subscribe({
        next: (response: any) => {
          if (response.success) {
            const proformas = response.data || [];
            this.listData1 = proformas.map((data: any, index: number) => ({
              No: index + 1,
              NamaKlien: data.client?.name || '-',
              TarikhKontrak: data.contract_date || '-',
              TempohKontrak: `${data.start_date || '-'} - ${data.end_date || '-'}`,
              JumlahKontrak: data.total_amount ? this.formatCurrency(data.total_amount) : 'RM 0.00',
              TempohProforma: data.proforma_period || '-',
              JumlahBulan: data.duration_months || '-',
              Tindakan: 'View'
            }));
          } else {
            this.listData1 = [];
          }
        },
        error: (err) => {
          console.error('Error fetching approved proformas:', err);
          this.listData1 = [];
        }
      });
    } catch (error) {
      console.error('Error in getInvoiceDetailsList:', error);
      this.listData1 = [];
    }
  }


  async getClientDetailsList() {
    if (this.contractId) {
      try {
        this.invoiceApiService.getInvoiceById(this.contractId).subscribe({
          next: (response: any) => {
            if (response.success && response.data) {
              const invoice = response.data;
              const items = invoice.items || [];
              this.listData2 = items.map((data: any, index: number) => ({
                No: index + 1,
                NoKontrak: data.contract_no || '-',
                Zon: data.zone || '-',
                Saat: data.duration || '-',
                Amaun: data.amount ? this.formatCurrency(data.amount) : 'RM 0.00'
              }));
            } else {
              this.listData2 = [];
            }
          },
          error: (err) => {
            console.error('Error fetching invoice details:', err);
            this.listData2 = [];
          }
        });
      } catch (error) {
        console.error('Error in getClientDetailsList:', error);
        this.listData2 = [];
      }
    } else {
      this.listData2 = [];
    }
  }

  onClientClick(row: any) {
    console.log('Client clicked:', row);
    this.contractId = row.No;
    this.invoiceId = '';
    this.formData = row;
  }
  onTableLinkRowClick(event: any) {
    const { link, value } = event;
    // this.router.navigate(['dashboard/advertisement_revenue/contract/', value?.No]);
  }


  onSubmit(type: number) {
    if (type === 0) {
      this.modal.confirm({
        nzTitle: 'Sahkan Kelulusan?',
        nzContent: 'Adakah anda pasti semua maklumat lengkap dan ingin meluluskan permohonan ini?',
        nzOnOk: () => {
          console.log('Diluluskan');
          this.router.navigate(['/result/advertisement_material'], {
            queryParams: { resultType: '6' }
          });
        }
      });
    }
  }
}

