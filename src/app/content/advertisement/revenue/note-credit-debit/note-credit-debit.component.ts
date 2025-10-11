import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTableQueryParams } from 'ng-zorro-antd/table';

// api imports
import { UsersApiService } from '../../../../services/usersApi/users-api.service';
import { NoteCreditDebitApiService } from '../../../../services/note-credit-debit-api/note-credit-debit-api.service';




// components
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../../components/list-table/list-table.component';

import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';

import { treeCollapseMotion } from 'ng-zorro-antd/core/animation';
// interface NoteCreditData {
//   agencycode: string;
//   agencyName: string;
//   mediatype: string;
//   channel: string;
//   Tempohproforma: string[];
//   [key: string]: any; // fallback for extra keys
// }


@Component({
  selector: 'app-note-credit-debit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ListTableComponent,
    NzFormModule,
    NzCheckboxModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzDividerModule,
    NzGridModule,
    NzImageModule,
    NzSelectModule,
    NzInputModule,
    NzDescriptionsModule
  ],
  templateUrl: './note-credit-debit.component.html',
  styleUrls: ['./note-credit-debit.component.scss'],
})
export class NoteCreditDebitComponent implements OnInit {
  roleId: any = localStorage.getItem('user_role');

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private users: UsersApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private noteCreditDebitApi: NoteCreditDebitApiService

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

  onTableLinkRowClick(event: any) {
    const { link, value } = event;
    this.router.navigate(['dashboard/advertisement_revenue/cipta-nota-kredit', value?.No]);
  }



  showForm = false;

  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal = false;

  role: any = 'client';
  userId: any = '';
  usersList: any = [];

  // 🔹 Table Headers1
  tableHeaders: TableHeader[] = [];



  // 🔹 Table Headers2
  tableHeaders1: TableHeader[] = [];



  listData: any = [];
  listData1: any = [];



  rowActions = this.roleId === 'provider' ? [
    {
      label: 'Cipta Nota Kredit',
      icon: 'plus',
      callback: (row: any) => this.showInvoiceDetails(row),
    },
  ] : [
    {
      label: 'Lihat',
      icon: 'eye',
      callback: (row: any) => this.showInvoiceDetails(row),
    },
  ];


  // bulanList = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei'];
  showInvoiceDetails(row: any) {
    // Use a unique field from your row, e.g., NoInvois
    this.userId = row.NoInvois;

    // Populate formData with details for display
    this.formData = {
      agencycode: row.KodKlienAgensi,
      agencyName: row.NamaKlienAgensi,
      noinvois: row.NoInvois, // or row.MediaType if exists
      TarikhInvois: row.TarikhInvois,
      jennismedia: row.Mediatype,
      saluran: row.Channel,
      bulansiaran: row.Bulansiaran,
      jumlah: row.JumlahInvois
    };
  }
  showFilterModal = false;

  tableProperties3: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 5,
    bordered: true,
    searchable: true,
    total: 0,
  }




  tableProperties: TableProperties = {
    showPagination: true,
    pageIndex: 1,
    pageSize: 5,
    bordered: true,
    searchable: true,
    customButtons: [],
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
  ngOnInit(): void {
    this.filterForm = this.fb.group({
      bulanSiaran: [null],
      namaKlienAgensi: [''],
    });

    // Initialize table properties with colors first
    this.initializeTableProperties();

    // Initialize table headers and buttons based on role
    this.initializeTableHeaders();
    this.initializeTableHeaders1();
    this.initializeCustomButtons();

    // ... your dummyData load

    // Load dummy data from service
    const dummyData = this.noteCreditDebitApi.getPackageListDummy();
    this.listData = dummyData.content;
    this.tableProperties.total = dummyData.totalRecords;

    // Debug: Log the status values to see what we're working with
    console.log('Data loaded:', this.listData);
    console.log('Table properties:', this.tableProperties);

    const dummyData1 = this.noteCreditDebitApi.getCiptaListDummy();
    this.listData1 = dummyData1.content;
    this.tableProperties1.total = dummyData1.totalRecords;
    //   this.originalListData = this.listData1.map((item: unknown) => {
    //   const data = item as any;
    //   return {
    //     ...data,
    //     TempohproformaDropdown: data.Tempohproforma
    //   };
    // })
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

  initializeTableProperties() {
    this.tableProperties.chipsColor = {
      Status: {
        Baharu: '#477DBB',
        kuiri: '#F4D35E',
        Kuiri: '#F4D35E',
        Lulus: '#4CAF50',
        'Telah Bayar': '#8BC34A',
        'Menunggu Kelulusan': '#FF9800',
        Kemaskini: '#2196F3',
        'Belum Bayar': '#FF5722',
      },
      Status_Nota_Kredit: {
        Baharu: '#477DBB',
        kuiri: '#F4D35E',
        Kuiri: '#F4D35E',
        Lulus: '#4CAF50',
        'Telah Bayar': '#8BC34A',
        'Menunggu Kelulusan': '#FF9800',
        Kemaskini: '#2196F3',
        'Belum Bayar': '#FF5722',
      },
      Status_Nota_Kredit_Client: {
        Baharu: '#477DBB',
        kuiri: '#F4D35E',
        Kuiri: '#F4D35E',
        Lulus: '#4CAF50',
        'Telah Bayar': '#8BC34A',
        'Menunggu Kelulusan': '#FF9800',
        Kemaskini: '#2196F3',
        'Belum Bayar': '#FF5722',
      },
    };

    this.tableProperties.chipsBackground = {
      Status: {
        Baharu: '#D6E1EF',
        kuiri: '#FDF4D3',
        Kuiri: '#FDF4D3',
        Lulus: '#E8F5E8',
        'Telah Bayar': '#F1F8E9',
        'Menunggu Kelulusan': '#FFF3E0',
        Kemaskini: '#E3F2FD',
        'Belum Bayar': '#FFEBEE',
      },
      Status_Nota_Kredit: {
        Baharu: '#D6E1EF',
        kuiri: '#FDF4D3',
        Kuiri: '#FDF4D3',
        Lulus: '#E8F5E8',
        'Telah Bayar': '#F1F8E9',
        'Menunggu Kelulusan': '#FFF3E0',
        Kemaskini: '#E3F2FD',
        'Belum Bayar': '#FFEBEE',
      },
      Status_Nota_Kredit_Client: {
        Baharu: '#D6E1EF',
        kuiri: '#FDF4D3',
        Kuiri: '#FDF4D3',
        Lulus: '#E8F5E8',
        'Telah Bayar': '#F1F8E9',
        'Menunggu Kelulusan': '#FFF3E0',
        Kemaskini: '#E3F2FD',
        'Belum Bayar': '#FFEBEE',
      },
    };
  }

  initializeTableHeaders() {
    // For provider role, show original table
    if (this.roleId === 'provider') {
      this.tableHeaders = [
        { title: 'No', key: 'No', sortable: true, filterable: false },
        { title: 'No Invois', key: 'NoInvois', sortable: true, filterable: false, link: true, linkKey: 'No Invois' },
        { title: 'Tarikh Invois', key: 'TarikhInvois', sortable: true, filterable: false },
        { title: 'Kod Klien / Agensi', key: 'KodKlienAgensi', sortable: true, filterable: false },
        { title: 'Nama Klien / Agensi', key: 'NamaKlienAgensi', sortable: true, filterable: false },
        { title: 'Saluran', key: 'Channel', sortable: true, filterable: false },
        { title: 'Bulan siaran', key: 'Bulansiaran', sortable: true, filterable: false },
        { title: 'Jumlah Invois', key: 'JumlahInvois', sortable: true, filterable: false },
        { title: 'Status Nota Kredit', key: 'Status', sortable: true, filterable: false, chips: true }
      ];
      return;
    }

    // For RTM role, show specific table
    if (this.roleId === 'agency') {
      this.tableHeaders = [
        { title: 'No', key: 'No', sortable: true, filterable: false },
        { title: 'Jenis Pindan', key: 'Jenis_Pindan', sortable: true, filterable: false },
        { title: 'No.Nota Kredit', key: 'No_Nota_Kredit', sortable: true, filterable: false },
        { title: 'Tarikh', key: 'Tarikh_Invois_client', sortable: true, filterable: false },
        { title: 'Saluran', key: 'Channel', sortable: true, filterable: false },
        { title: 'Bulan Siaran', key: 'Bulan_Siaran_client', sortable: true, filterable: false },
        { title: 'Jumlah Invois', key: 'Jumlah_Invois_Client', sortable: true, filterable: false },
        { title: 'Status Nota Kredit', key: 'Status_Nota_Kredit_Client', sortable: true, filterable: false, chips: true },
      ];
      return;
    }


    // For all other roles (approver, agency, etc.), show this table
    this.tableHeaders = [
      { title: 'No', key: 'No', sortable: true, filterable: false },
      { title: 'Jenis Pindan', key: 'Jenis_Pindan', sortable: true, filterable: false },
      { title: 'No.Nota Kredit', key: 'No_Nota_Kredit', sortable: true, filterable: false },
      { title: 'Tarikh', key: 'TarikhInvois', sortable: true, filterable: false },
      { title: 'Kod Klien / Agensi', key: 'KodKlienAgensi', sortable: true, filterable: false },
      { title: 'Nama klien/Agensi', key: 'NamaKlienAgensi', sortable: true, filterable: false },
      { title: 'Saluran', key: 'Channel', sortable: true, filterable: false },
      { title: 'Bulan Siaran', key: 'Bulan_Siaran', sortable: true, filterable: false, chips: true },
      { title: 'jumlah', key: 'JumlahInvois', sortable: true, filterable: false, chips: true },
      { title: 'Status Nota Kredit', key: 'Status_Nota_Kredit', sortable: true, filterable: false, chips: true },
    ];
  }
  initializeCustomButtons() {
    this.tableProperties.customButtons = [
      {
        label: 'Penapis',
        type: 'primary',
        action: () => {
          console.log("filter clicked")
          this.showFilterModal = true;
        },
      },
    ];

    // Add Cipta Nota Depit button only for provider role
    if (this.roleId === 'provider') {
      this.tableProperties.customButtons.push({
        label: '+ Cipta Nota Depitddd',
        type: 'primary',
        action: () => {
          console.log('Add clicked');
          this.showForm = true;
        }
      });
    }
  }

  initializeTableHeaders1() {
    if (this.roleId === 'provider') {
      // Show all columns for provider
      this.tableHeaders1 = [
        { title: 'No', key: 'No', sortable: true, filterable: false },
        { title: 'Nama Klien', key: 'NamaKlien', sortable: true, filterable: false, link: true, linkKey: 'NamaKlien' },
        { title: 'Tarikh Kontrak', key: 'Tarikhkontrak', sortable: true, filterable: false },
        { title: 'Tempoh Proforma', key: 'Tempohproforma' },
        { title: 'Jumlah Kasar', key: 'Jumlahkasar', sortable: true, filterable: false },
        { title: 'Komisen(-)', key: 'komisen', sortable: true, filterable: false },
        { title: 'SST(+)', key: 'sst', sortable: true, filterable: false },
        { title: 'Jumlah Bersih', key: 'Jumlahbersih', sortable: true, filterable: false },
      ];
    } else {
      // Show limited columns for other roles
      this.tableHeaders1 = [
        { title: 'Nama Klien', key: 'NamaKlien', sortable: true, filterable: false, link: true, linkKey: 'NamaKlien' },
        { title: 'Jumlah Kasar', key: 'Jumlahkasar', sortable: true, filterable: false },
        { title: 'Komisen(-)', key: 'komisen', sortable: true, filterable: false },
        { title: 'Jumlah Bersih', key: 'Jumlahbersih', sortable: true, filterable: false },
      ];
    }
  }

  onTableSearchChange(keyword: string) {
    this.filterData.keywords = keyword;
    this.filterData.pageNumber = 1; // Reset to first page on search
    // this.getUsersList(); // Call your API with the updated filterData
  }


  // applyFilters() {
  // this.showFilterModal = false;
  // // 🔹 Here you can call API or filter your tableData using this.filterData
  // console.log('Applied filters:', this.filterData);
  // }
  // applyFilters() {
  //   this.showFilterModal = false;
  //   const values = this.filterForm.value;
  //   console.log("Applied filters:", values);

  //   // Example: filter listData based on namaKlienAgensi
  //   if (values.namaKlienAgensi) {
  //     this.listData = this.originalListData.filter((x: any) =>
  //       x.NamaKlienAgensi?.toLowerCase().includes(values.namaKlienAgensi.toLowerCase())
  //     );
  //   } else {
  //     this.listData = [...this.originalListData];
  //   }
  // }

  goToBorangNotaKredit() {
    // Example: if you want to pass selected row ID
    const selectedRow = this.listData1[0]; // or track currently selected row
    this.router.navigate(
      ['/dashboard/advertisement_revenue/borang-nota-kredit', selectedRow.No],
      { state: { data: selectedRow } }
    );
  }





  return() {
    this.showForm = false;
    this.userId = '';
  }

  successScreen = false;
  successData = {
    heading: '',
    text: '',
    buttonText: ''
  };
  confirmsend(): void {
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hantar nota kredit ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => {
        // 👉 show success screen
        this.successScreen = true;
        this.successData = {
          heading: 'Nota Kredit telah dijana dan dihantar kepada pelulus !',
          text: 'Nota kredit telah dihantar kepada pelulus untuk semakan',
          buttonText: 'Papan Pemuka'
        };
      },
      nzCancelText: 'Tidak',
      nzOnCancel: () => {
        console.log('Hantar dibatalkan');
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }


  confirmDelete(): void {
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hapus nota kredit ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => {
        // 👉 show success screen
        this.successScreen = true;
        this.successData = {
          heading: 'Nota Kredit berjaya dihapus!',
          text: 'Nota kredit telah dihapus dalam sistem',
          buttonText: 'Papan Pemuka'
        };
      },
      nzCancelText: 'Tidak',
      nzOnCancel: () => {
        console.log('Hapus dibatalkan');
      }
    });

  }


  confirmsave(): void {
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin simpan nota kredit ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => {
        // 👉 show success screen
        this.successScreen = true;
        this.successData = {
          heading: 'Nota Kredit berjaya disimpan !',
          text: 'Nota kredit telah disimpan dalam sistem',
          buttonText: 'Papan Pemuka'
        };
      },
      nzCancelText: 'Tidak',
      nzOnCancel: () => {
        console.log('Simpan dibatalkan');
      }
    });
  }

  sstChoice: string = '8%';
  FormData = {
    jumlah: 0,
    komisenAmount: 0,
    sstAmount: 0,
    totalAmount: 0,
  };

  onSstChange(value: string) {
    this.sstChoice = this.sstChoice === value ? '' : value; // toggle
    const sstRate = this.sstChoice === '6%' ? 0.06 : this.sstChoice === '8%' ? 0.08 : 0;
    this.FormData.sstAmount = this.FormData.jumlah * sstRate;
    this.calculateTotal();
  }


  calculateTotal() {
    this.FormData.totalAmount =
      this.FormData.jumlah - this.FormData.komisenAmount + this.FormData.sstAmount;
  }

}


