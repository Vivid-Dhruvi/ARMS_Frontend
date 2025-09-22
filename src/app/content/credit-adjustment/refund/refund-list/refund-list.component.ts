import { Component } from '@angular/core';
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
import { NzTableQueryParams, NzTableComponent } from 'ng-zorro-antd/table';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { AdvertisingApiService } from '../../../../services/advertisingApi/advertising-api.service';
import { TableHeader,ListTableComponent, TableProperties} from '../../../../components/list-table/list-table.component';

@Component({
  selector: 'app-refund',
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
    NzSelectModule,
    NzDropDownModule,
    NzPopoverModule,
    NzTableComponent
],
  templateUrl: './refund-list.component.html',
  styleUrl: './refund-list.component.scss'
})

export class RefundComponent {
 filterForm!: FormGroup;
    clientsList = [
    { value: 'client1', label: 'Media Kreatif Sdn. Bhd' },
    { value: 'client2', label: 'Healthy Fit Sdn. Bhd' },
    { value: 'client3', label: 'D’bakery' },
    { value: 'client4', label: 'Mega Kreatif Sdn. Bhd' },
    { value: 'client5', label: 'Kementerian Komunikasi' },
  ];

  
   constructor(
     private route: ActivatedRoute,
     private fb: FormBuilder,
     private router: Router,
     private advertising: AdvertisingApiService,
     private modal: NzModalService,
     private image: NzImageService,
     private activatedRoute: ActivatedRoute
   ) {
      this.filterForm = this.fb.group({
      mediaType: [null],
      clientNo: [null],
      clientName: [null],
    });
    }
 
   roleId: any = localStorage.getItem('user_role'); // 1: Admin, 2: Client, 3: Staff
   //userTypeId: any = localStorage.getItem('user_type'); // 1: Admin, 2: Client, 3: Staff
 userTypeId: any = '1'; // 1: Admin, 2: Client, 3: Staff

   formData: any = {};
   verificationForm!: FormGroup;
   showSebabModal: boolean = false;
   isFilterVisible: boolean = false;
 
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
       title: 'Tarikh Resit',
       key: 'dateofReceipt',
       sortable: false,
       filterable: false,
     },
     {
       title: 'Jenis Bayaran',
       key: 'paymentType',
       sortable: true,
       filterable: true,
     },
     {
       title: 'Jumlah Resit',
       key: 'totalReceipts',
       sortable: false,
       filterable: true,
     },
     {
       title: 'Baki Resit',
       key: 'receiptBalance',
       sortable: true,
       filterable: false,
     }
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
     searchable: false,
     chipsColor: {
       statusDesc: { // Changed from 'status' to 'statusDesc' to match the key in your data
         'Semakan BPP': '#F7BE13',
       },
     },
     chipsBackground: {
       statusDesc: { // Changed from 'status' to 'statusDesc' to match the key in your data
         'Semakan BPP': '#FFF7DE',
       },
     },
     total: 0,
   };
 
   filterData = {
     keywords: '',
     sortBy: 'statusDesc',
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
      // if (['1', '3'].includes(this.userTypeId)) { // example criteria
      if (['1', '3'].includes('1')) { 
    this.tableHeaders.push({
      title: 'Status',
      key: 'statusDesc',
      sortable: true,
      filterable: true,
    });
  }
     await this.getAdvertisingList();
 
     // Subscribe to paramMap to detect changes in packageId
     this.route.paramMap.subscribe((params) => {
       const packageId = params.get('packageId');
       console.log('ngOnInit', params.get('packageId'))
       if (packageId) {
         this.setPackageId(packageId, false);
       } else {
         this.resetPackageId(false);
       }
     });
     console.log('ngOnInit', this.packageId)
   }
 
   setPackageId(id: any, navigate: boolean = true) {
     this.packageId = id;
     debugger;
     console.log('setpackageId', this.packageId)
     if (navigate) {
       if (['1','8','9','10'].includes(this.userTypeId)){
         this.router.navigate(['/dashboard/credit_adjustment/refund/receipt_infromation', id]);
       } else if (['2','3','4','5','6','7'].includes(this.userTypeId)){
         this.router.navigate(['/dashboard/credit_adjustment/refund/receipt_infromation', id]);
       } else if (['11'].includes(this.userTypeId)){
         this.router.navigate(['/dashboard/credit_adjustment/refund/receipt_infromation', id]);
       }
     }
   }
 
   resetPackageId(navigate: boolean = true) {
     this.packageId = '';
     this.platformId = '';
     if (navigate) {
       this.router.navigate(['/dashboard/credit_adjustment/refund/receipt_infromation']);
     }
   }
 
   async getAdvertisingList() {
     console.log('getAdvertisingList', this.filterData);
     this.loadingState = true;
     
     // Use setTimeout to simulate API call
     setTimeout(() => {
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
       this.loadingState = false;
     }, 500);
   }
 
   onGroupChange(value: number | null) {
     this.filterData.filters = {
       ...this.filterData.filters,
       statusId: value !== null ? [value] : [] // Changed to statusId to match the filter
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
         delete filters[item.key];
       }
     });
 
     this.filterData.filters = filters;
 
     this.getAdvertisingList();
   }
 
   onTableSearchChange(keyword: string) {
     this.filterData.keywords = keyword;
     this.filterData.pageNumber = 1;
     this.getAdvertisingList();
   }
 
   goToCreatePackage() {
     this.router.navigate(['/dashboard/credit_adjustment/new_cancellation']);
   }

     resetFilters() {
    this.filterForm.reset();
  }

  applyFilters() {
    const values = this.filterForm.value;
    console.log('Applied Filters:', values);

    this.filterData.filters = {
      ...this.filterData.filters,
      mediaType: values.mediaType ? [values.mediaType] : [],
      clientNo: values.clientNo ? [values.clientNo] : [],
      clientName: values.clientName ? [values.clientName] : [],
    };

    this.getAdvertisingList();
  }

  toggleFilterDropdown() {
    this.isFilterVisible = !this.isFilterVisible;
  }

  closeFilterDropdown() {
    this.isFilterVisible = false;
  }
}
