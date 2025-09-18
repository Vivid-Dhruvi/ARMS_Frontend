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
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { filter } from 'rxjs';
import { AdvertisingApiService } from '../../../../services/advertisingApi/advertising-api.service';
import { NzRadioModule } from 'ng-zorro-antd/radio';

@Component({
  selector: 'app-materials',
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
    NzRadioModule
  ],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.scss',
})
export class ListingComponent {
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private advertising: AdvertisingApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute
  ) { }

  roleId: any = localStorage.getItem('user_role'); // 1: Admin, 2: Client, 3: Staff
  userTypeId: any = localStorage.getItem('user_type'); // 1: Admin, 2: Client, 3: Staff

  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal: boolean = false;

  listGroup: { value: number | null, label: string }[] = [
    {
      value: null,
      label: 'Semua'
    },
    {
      value: 1,
      label: 'Semak'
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
      label: 'Telah Bayar'
    }
  ];

  selectedGroup: number | null = null;

  packageId: any = '';
  platformId: any = '';
  usersList: any = [];

  tableHeaders: TableHeader[] = [
    {
      title: 'Bil.',
      key: 'no',
      sortable: false,
      filterable: false,
    },
    {
      title: 'No. Resit',
      key: 'receiptNo',
      sortable: false,
      filterable: false,
    },
    {
      title: 'No. Kontrak',
      key: 'contractNo',
      sortable: false,
      filterable: false,
    },
    {
      title: 'Nama Klien / Agensi',
      key: 'clientName',
      sortable: true,
      filterable: true,
    },
    {
      title: 'Jenis Media',
      key: 'mediaTypeDesc',
      sortable: false,
      filterable: true,
    },
    {
      title: 'Tarikh Resit',
      key: 'receiptDate',
      sortable: true,
      filterable: false,
    },
    {
      title: 'Status',
      key: 'statusDesc',
      sortable: false,
      filterable: true,
      chips: true
    },
  ];

  listData: any = [];

  rowActions = [
    {
      label: 'Lihat',
      icon: 'eye',
      callback: (row: any) => this.setPackageId(row.id),
    },
  ];

  tableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 10,
    bordered: true,
    searchable: true,
    chipsColor: {
      status: {
        'Semak': '#285689',
        'Kemaskini': '#F7BE13',
        'Kuiri': '#FF8C00',
        'Telah Bayar': '#1C6552',
      },
    },
    chipsBackground: {
      status: {
        'Semak': '#D6EFFF',
        'Kemaskini': '#FFF7DE',
        'Kuiri': '#FFE5C5',
        'Telah Bayar': '#E1F8EE',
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

    // Subscribe to paramMap to detect changes in packageId
    this.route.paramMap.subscribe((params) => {
      const packageId = params.get('packageId');
      console.log('ngOnInit', params.get('packageId'))
      if (packageId) {
        this.setPackageId(packageId, false); // You may need to fetch platformId if needed
      } else {
        this.resetPackageId(false);
      }
    });
    console.log('ngOnInit', this.packageId)
  }

  setPackageId(id: any, navigate: boolean = true) {
    this.packageId = id;
    console.log('setpackageId', this.packageId)
    if (navigate) {
      if (['1','8','9','10'].includes(this.userTypeId)){
        this.router.navigate(['/dashboard/advertisement_package/edit', id]);
      } else if (['2','3','4','5','6','7'].includes(this.userTypeId)){
        this.router.navigate(['/dashboard/advertisement_package/edit', id]);
      } else if (['11'].includes(this.userTypeId)){
        this.router.navigate(['/dashboard/advertisement_package/receipt', id]);
      }
    }
  }

  resetPackageId(navigate: boolean = true) {
    this.packageId = '';
    this.platformId = '';
    if (navigate) {
      this.router.navigate(['/dashboard/advertisement_package/listing']);
    }
  }

  async getAdvertisingList() {
    console.log('getAdvertisingList', this.filterData);
    // this.loadingState = true;
    // this.users.getUsers(this.filterData).subscribe({
    //   next: (data) => {
    //     this.listData = data.content.map((user: any) => ({
    //       id: user.id,
    //       name: user.company_name ?? user.department_name ?? user.name,
    //       email: user.email,
    //       user_type_name: user.user_type_name,
    //       status: user.status,
    //     }));
    //     this.tableProperties.total = data.totalElements || this.listData.length;
    //     this.loadingState = false;
    //   },
    //   error: (err) => {
    //     console.error('Error:', err);
    //     this.loadingState = false;
    //   },
    // });

    let adsData = this.advertising.getPackageListDummy();

    this.listData = adsData.content.map((data: any, index: number) => ({
      no: index + 1,
      id: data.id,
      receiptNo: data.receiptNo || '-',
      contractNo: data.contractNo || '-',
      clientName: data.clientName || '-',
      mediaType: data.mediaType || '-',
      mediaTypeDesc: data.mediaTypeDesc || '-',
      receiptDate: data.receiptDate || '-',
      statusId: data.statusId || '-',
      statusDesc: data.statusDesc || '-',
    }));


    this.tableProperties.total = adsData.totalRecords;
  }

  // onSubmit(type: any) {
  //   if (type === 'approve') {
  //     this.modal.confirm({
  //       nzTitle: '<i>Sahkan pakej iklan tersebut?</i>',
  //       nzContent: '<b>Adakah anda bersetuju dengan pakej iklan ini?</b>',
  //       nzOnOk: () => console.log('OK'),
  //     });
  //   } else {
  //     this.modal.confirm({
  //       nzTitle: '<i>Tolak pendaftaran pengguna?</i>',
  //       nzContent:
  //         '<b>Pelanggan akan dimaklumkan tentang maklumat yang perlu diperbetulkan.</b>',
  //       nzOnOk: () => {
  //         this.showSebabModal = false;
  //       },
  //     });
  //   }
  // }

  onGroupChange(value: number | null) {
    this.filterData.filters = {
      ...this.filterData.filters, // keep existing filters
      status: value !== null ? [value] : []
    };

    this.getAdvertisingList();
  }

  onTableQueryParamsChange(params: NzTableQueryParams) {
    console.log('onTableQueryParamsChange', params);

    // Handle pagination
    this.filterData.pageNumber = params.pageIndex;
    this.filterData.pageSize = params.pageSize;

    // Handle sorting
    const sort = params.sort.find((item) => item.value !== null);
    if (sort) {
      this.filterData.sortBy = sort.key;
      this.filterData.sortDir = sort.value === 'ascend' ? 'asc' : 'desc';
    }

    // Handle filters - merge instead of replacing
    const filters: { [key: string]: any[] } = { ...this.filterData.filters };

    params.filter.forEach((item: any) => {
      if (item.value && item.value.length > 0) {
        filters[item.key] = item.value;
      } else {
        delete filters[item.key]; // clean up empty filters
      }
    });

    this.filterData.filters = filters;

    this.getAdvertisingList();
  }

  onTableSearchChange(keyword: string) {
    this.filterData.keywords = keyword;
    this.filterData.pageNumber = 1; // Reset to first page on search
    this.getAdvertisingList();
  }

  goToCreatePackage() {
    this.router.navigate(['/dashboard/advertisement_package/create']);
  }

}
