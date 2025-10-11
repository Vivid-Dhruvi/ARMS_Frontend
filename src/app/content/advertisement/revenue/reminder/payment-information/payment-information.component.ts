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

  import { NoteCreditDebitApiService } from '../../../../../services/note-credit-debit-api/note-credit-debit-api.service';
import { NzRadioModule } from 'ng-zorro-antd/radio';
  // components
  import {
    ListTableComponent,
    TableHeader,
    TableProperties,
  } from '../../../../../components/list-table/list-table.component';
  import { FilePreviewComponent } from '../../../../../components/file-preview/file-preview.component';
  import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
  import { treeCollapseMotion } from 'ng-zorro-antd/core/animation';
  @Component({
    selector: 'app-payment-information-client',
    standalone: true,
    imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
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
      NzSelectModule,
      NzInputModule,
      FilePreviewComponent,
      NzDescriptionsModule,
        ReactiveFormsModule,
      FormsModule,
      NzModalModule,
      NzSelectModule,
      NzInputModule,
      NzGridModule,
      NzFormModule,
      NzRadioModule
    ],
    templateUrl: './payment-information.component.html',
    styleUrl: './payment-information.component.scss'
  })
  export class PaymentInformationClientComponent {
    // Stepper logic
    currentStep = 1;
    paymentInfo: {
      jumlah?: string;
      tarikh?: string;
      paymentType?: string;
      rujukanSlip?: string;
      catatan?: string;
      resitPembayaranFile?: File | null;
      dokumenSokonganFile?: File | null;
    } = {};

    onFileChange(event: Event, type: 'resitPembayaran' | 'dokumenSokongan') {
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length > 0) {
        if (type === 'resitPembayaran') {
          this.paymentInfo.resitPembayaranFile = input.files[0];
        } else {
          this.paymentInfo.dokumenSokonganFile = input.files[0];
        }
      }
    }

    nextStep() {
      if (this.currentStep < 3) {
        this.currentStep++;
      }
    }

    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--;
      }
    }

    submit() {
      // TODO: Implement submit logic (e.g., call API, show modal, etc.)
      this.modal.success({
        nzTitle: 'Berjaya',
        nzContent: 'Maklumat pembayaran telah dihantar.'
      });
      this.currentStep = 1;
      this.paymentInfo = {};
    }
    constructor(
      private route: ActivatedRoute,
      private fb: FormBuilder,
      private router: Router,
      private modal: NzModalService,
      private image: NzImageService,
      private noteCreditDebitApi: NoteCreditDebitApiService

    ) {}



  showform=true;

    formData: any = {};
    verificationForm!: FormGroup;
    showSebabModal = false;

    role: any = 'client';
    userId: any = '';
    usersList: any = [];



    // 🔹 Table Headers2
  tableHeaders: TableHeader[] = [
    { title: 'No', key: 'No'},
    { title: 'No.Dokumen', key: 'No_Dokumen'},
    { title: 'Tarikh ', key: 'Tarikh_cilent' },
    { title: 'Bulan Siaran', key: 'Bulan_Siaran_client' },   // custom cell render
    { title: 'Saluran', key: 'Saluran_client'},
    { title: 'Tunggakan', key: 'Tunggakan_client' },
  ];



    listData: any = [];
    listData1: any = [];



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
        jennismedia:row.Mediatype,
        saluran:row.Channel,
        bulansiaran:row.Bulansiaran,
        jumlah:row.JumlahInvois
      };
    }
    showFilterModal = false;



    tableProperties: TableProperties = {
      showPagination: true,
      pageIndex: 1,
      pageSize: 5,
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


    return() {
      this.showform=false;
      this.userId='';
    }

    // ✅ Reset Filters
    
  filterForm!: FormGroup;
  originalListData:any=[];
  ngOnInit(): void {
    this.filterForm = this.fb.group({
      bulanSiaran: [null],
      namaKlienAgensi: [''],
    });

    
    // ... your dummyData load

      // Load dummy data from service
      const dummyData = this.noteCreditDebitApi.paymentINformation();
      this.listData = dummyData.content;
      this.tableProperties.total = dummyData.totalRecords;

        if (this.listData.length > 0) {
      this.showInvoiceDetails(this.listData[0]); // first row oda details 

    }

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

    onTableSearchChange(keyword: string) {
      this.filterData.keywords = keyword;
      this.filterData.pageNumber = 1; // Reset to first page on search
      // this.getUsersList(); // Call your API with the updated filterData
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
    nzContent: 'Adakah anda pasti ingin hantar bukti bayaran ini ?',
    nzOkText: 'Ya',
    nzOkType: 'primary',
    nzOnOk: () => {
      // 👉 show success screen
      this.successScreen = true;
      this.successData = {
        heading: 'Pembayaran anda berjaya!',
        text: 'Anda akan menerima resit rasmi selepas pengesahan oleh pihak penyedia. Sila semak emal a lanjut',
        buttonText: 'Papan Pemuka'
      };
    },
    nzCancelText: 'Tidak',
    nzOnCancel: () => {
      console.log('Hantar dibatalkan');
    }
  });
}
// Pembayaran anda berjaya!

// Anda akan menerima resit rasmi selepas pengesahan oleh pihak penyedia. Sila semak emal a lanjut

goToDashboard() {
  this.router.navigate(['/dashboard']);
}



  

  }






