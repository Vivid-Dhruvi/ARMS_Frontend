import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzFormItemComponent, NzFormModule } from "ng-zorro-antd/form";
import { NzColDirective, NzGridModule, NzRowDirective } from "ng-zorro-antd/grid";
import { NzInputNumberComponent } from "ng-zorro-antd/input-number";
import { NzRadioGroupComponent, NzRadioModule } from "ng-zorro-antd/radio";
import { NzSelectComponent, NzOptionComponent } from "ng-zorro-antd/select";
import { NzBreadCrumbComponent } from "ng-zorro-antd/breadcrumb";
import { NzCardComponent } from "ng-zorro-antd/card";
import { NzTabSetComponent, NzTabComponent } from "ng-zorro-antd/tabs";
import { CommonModule } from '@angular/common';
import { ListTableComponent, TableHeader, TableProperties } from '../../../../components/list-table/list-table.component';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { VerificationFormComponent } from '../../../commissioning/verification-form/verification-form.component';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersApiService } from '../../../../services/usersApi/users-api.service';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzSelectModule } from 'ng-zorro-antd/select';


@Component({
  selector: 'app-refund-list-2',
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
      NzRadioModule,
      NzTableModule,
      NzSelectModule,
    ],
  templateUrl: './refund-list-2.component.html',
  styleUrl: './refund-list-2.component.scss'
})
export class RefundList2Component {
  constructor(
     private route: ActivatedRoute,
     private fb: FormBuilder,
     private router: Router,
     private users: UsersApiService,
     private modal: NzModalService,
     private image: NzImageService,
     private activatedRoute: ActivatedRoute
   ) {
   }
 
 
   roleId = localStorage.getItem('user_role') // 1: Admin, 2: Client, 3: Staff
   formData: any = {};
   verificationForm!: FormGroup;
   showSebabModal: boolean = false;
   listGroup: string[] = ['Maklumat Resit', 'Maklumat Dokumen', 'Pelarasan Kredit'];
   selectedGroup: string = 'Maklumat Resit';
   radioValue = 'Pulangan Balik';
 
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
       key: 'index',
       sortable: true,
       width: '50px'
     },
     {
       title: 'Jenis Pentauliahan',
       key: 'commissioning_type',
       sortable: true,
       filterable: true,
       filterOptions: [
         { text: 'Baharu', value: 'new' },
         { text: 'Pembaharuan', value: 'renew' },
       ]
     },
     {
       title: 'Tarikh Permohonan',
       key: 'application_date',
       sortable: true,
     },
     {
       title: 'Status',
       width: '150px',
       key: 'status',
       sortable: true,
       filterable: true,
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
         'Kemaskini': '#F7BE13',
         'Lulus': '#1C6552',
         'Hantar': '#477DBB',
         'Kuiri': '#FF8C00',
       },
     },
     chipsBackground: {
       status: {
         'Simpan': '#D6E1EF',
         'Dalam Semakan': '#FFF7DE',
         'Kemaskini': '#FFF7DE',
         'Lulus': '#E1F8EE',
         'Hantar': '#D6E1EF',
         'Kuiri': '#FFE5C5',
       },
     },
     total: 6,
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
     this.route.paramMap.subscribe((params: any) => {
       const userId = params.get('userId');
       if (userId) {
         this.setUserId(userId, false); // don't navigate again if already on this route
       } else {
         this.resetUserId(false);
       }
     });
 
     this.getStatusList();
     this.getDocumentList();
   }
 
   setUserId(id: any, navigate: boolean = true) {
     this.userId = id;
     if (navigate) {
       this.router.navigate(['/dashboard/commissioning/new', id]);
     }
   }
 
   resetUserId(navigate: boolean = true) {
     this.userId = '';
     if (navigate) {
       this.router.navigate(['/dashboard/commissioning/new']);
     }
   }
 
   async getStatusList() {
     this.loadingState = true;
 
     this.rowActions = [
       {
         label: 'Lihat',
         icon: 'eye',
         callback: (row: any) => this.setUserId(row.id),
       }
     ]
 
     this.statusList = [
       {
         index: '1.',
         id: 1,
         commissioning_type: 'renew',
         application_date: '24 Jul 2025',
         statusId: 1,
         status: this.getStatusClassNames(1),
       },
       {
         index: '2.',
         id: 2,
         commissioning_type: 'new',
         application_date: '22 Jul 2025',
         statusId: 2,
         status: this.getStatusClassNames(2),
       },
       {
         index: '3.',
         id: 3,
         commissioning_type: 'renew',
         application_date: '24 Jul 2025',
         statusId: 3,
         status: this.getStatusClassNames(3),
       },
       {
         index: '4.',
         id: 4,
         commissioning_type: 'new',
         application_date: '22 Jul 2025',
         statusId: 4,
         status: this.getStatusClassNames(4),
       },
       {
         index: '5.',
         id: 5,
         commissioning_type: 'renew',
         application_date: '24 Jul 2025',
         statusId: 5,
         status: this.getStatusClassNames(5),
       },
       {
         index: '6.',
         id: 6,
         commissioning_type: 'new',
         application_date: '22 Jul 2025',
         statusId: 6,
         status: this.getStatusClassNames(6),
       },
     ]
 
     this.loadingState = false;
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
       case 1:
         return 'Simpan';
       case 2:
         return 'Dalam Semakan';
       case 3:
         return 'Kemaskini';
       case 4:
         return 'Lulus';
       case 5:
         return 'Hantar';
       case 6:
         return 'Kuiri';
       default:
         return '';
     }
   }
 
   onStatusQueryParamsChange(params: NzTableQueryParams) {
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
     console.log('onStatusQueryParamsChange', this.filterData)
 
     this.getStatusList(); // Call your API with the updated filterData
   }
 
   onStatusSearchChange(keyword: string) {
     this.filterData.keywords = keyword;
     this.filterData.pageNumber = 1; // Reset to first page on search
 
     console.log('onStatusSearchChange', this.filterData)
     this.getStatusList(); // Call your API with the updated filterData
   }
 
   onDocumentQueryParamsChange(params: NzTableQueryParams) {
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
 
     console.log('onDocumentQueryParamsChange', this.filterData)
     this.getDocumentList(); // Call your API with the updated filterData
   }
 
   onDocumentSearchChange(keyword: string) {
     this.filterData.keywords = keyword;
     this.filterData.pageNumber = 1; // Reset to first page on search
     console.log('onDocumentSearchChange', this.filterData)
     this.getDocumentList(); // Call your API with the updated filterData
   }
}
