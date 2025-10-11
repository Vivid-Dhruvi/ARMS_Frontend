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
import { NoteCreditDebitApiService } from '../../../../../services/note-credit-debit-api/note-credit-debit-api.service';
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../../../components/list-table/list-table.component';
import { FilePreviewComponent } from '../../../../../components/file-preview/file-preview.component';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { treeCollapseMotion } from 'ng-zorro-antd/core/animation';
@Component({
  selector: 'app-resit-manual',
  standalone: true,
  imports: [CommonModule,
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
      NzFormModule],
  templateUrl: './resit-manual.component.html',
  styleUrl: './resit-manual.component.scss'
})
export class ResitManualComponent {
  receivedRow: any = {};
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private modal: NzModalService,
    private image: NzImageService,
    private noteCreditDebitApi: NoteCreditDebitApiService
  ) {
    // Get row data from router state if available
    const nav = this.router.getCurrentNavigation();
    this.receivedRow = nav?.extras?.state?.['data'] || null;
    // You can now use this.receivedRow in your component
  }




showform=true;

  formData: any = {};
  verificationForm!: FormGroup;
  showSebabModal = false;

  role: any = 'client';
  userId: any = '';
  usersList: any = [];

  // 🔹 Table Headers1






  listData: any = [];
  listData1: any = [];


showForm=false;

  showFilterModal = false;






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

  // ✅ Reset User
  resetUserId(navigate = true) {
    this.userId = '';
    if (navigate) {
      this.router.navigate(['dashboard/advertisement_revenue/reminder']);
    }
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
    const dummyData = this.noteCreditDebitApi.getPackageListDummy();
    this.listData = dummyData.content;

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

successScreen = false;
successData = {
  heading: '',
  text: '',
  buttonText: ''
};


goToDashboard() {
  this.router.navigate(['/dashboard']);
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
        heading: 'Resit REST-12344 telah berjaya dicipta !',
        text: 'Resit untuk pembayaran telah berjaya djiana dan hanter kepada pengguna',
        buttonText: 'Papan Pemuka'
      };
    },
    nzCancelText: 'Tidak',
    nzOnCancel: () => {
      console.log('Simpan dibatalkan');
    }
  });
}









}






