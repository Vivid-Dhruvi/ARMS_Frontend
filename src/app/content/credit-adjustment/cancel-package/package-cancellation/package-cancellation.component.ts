import { Component, Input, OnInit } from '@angular/core'; // Add OnInit
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../../components/list-table/list-table.component';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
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
import { AdvertisingApiService } from '../../../../services/advertisingApi/advertising-api.service';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { PackageApiService } from '../../../../services/packageApi/package-api.service';
import { NzMessageComponent, NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-package-cancellation',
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
    NzInputModule,
    NzBreadCrumbModule,
    NzCardModule,
    NzAlertModule,
    NzStepsModule,
    NzDescriptionsModule,
    NzTableComponent,
  ],
  templateUrl: './package-cancellation.component.html',
  styleUrl: './package-cancellation.component.scss',
})
export class PackageCancellationComponent implements OnInit {
  filterForm!: FormGroup;
  cancellationForm!: FormGroup;
  packageId: any;
  clientsList = [
    { value: 'client1', label: 'Media Kreatif Sdn. Bhd' },
    { value: 'client2', label: 'Healthy Fit Sdn. Bhd' },
    { value: 'client3', label: 'D’bakery' },
    { value: 'client4', label: 'Mega Kreatif Sdn. Bhd' },
    { value: 'client5', label: 'Kementerian Komunikasi' },
  ];

  // Flow state
  currentStep: number = 1;
  contractNumber: string = '';
  packageData: any = null;
  cancellationReason: string = '';

  // Roles
  userTypeId = localStorage.getItem('user_type');
  userId = localStorage.getItem('userId');
  role = 1;

  initializeUserType() {
    if (this.userTypeId == 'admin' || this.userTypeId == 'provider') {
      this.role = 1;
    } else if (this.userTypeId == 'rtm') {
      this.role = 4;
    } else if (
      this.userTypeId == 'government' ||
      this.userTypeId == 'company' ||
      this.userTypeId == 'user'
    ) {
      this.role = 3;
    } else if (this.userTypeId == 'agency') {
      this.role = 2;
    } else if (this.userTypeId == 'approver') {
      this.role = 5;
    } else {
      this.role = 3;
    }
  }

  showApproverForm: boolean = false;
  selectedStatus: 'agree' | 'disagree' | null = null;
  @Input() advertisingId!: string;

  steps = [
    { title: 'Masukkan No. Kontrak', description: 'Cari pakej iklan' },
    { title: 'Maklumat Pakej', description: 'Semak maklumat pakej' },
    { title: 'Sebab Pembatalan', description: 'Nyatakan sebab pembatalan' },
  ];

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private packageApi: PackageApiService,
    private modal: NzModalService,
    private image: NzImageService,
    private activatedRoute: ActivatedRoute,
    private message: NzMessageService
  ) {
    this.packageId = this.activatedRoute.snapshot.paramMap.get('packageId');
    this.filterForm = this.fb.group({
      mediaType: [null],
      clientNo: [null],
      clientName: [null],
    });

    this.cancellationForm = this.fb.group({
      contractNumber: ['', Validators.required],
      cancellationReason: ['',Validators.required],
      approverReason: [''],
    });
  }

ngOnInit(): void {
  this.initializeUserType();
  if (this.role === 2 || this.role === 3) {
    this.cancellationForm.get('cancellationReason')?.setValidators([Validators.required]);
    this.cancellationForm.get('cancellationReason')?.updateValueAndValidity();
  }

  if (this.role === 5) {
    this.cancellationForm.get('approverReason')?.setValidators([Validators.required]);
    this.cancellationForm.get('approverReason')?.updateValueAndValidity();
  }
  // ✅ Check if packageData is passed via router state
  if(this.packageId) {
    
    this.getPackageData();
    this.currentStep = 2;
  }
  

  // this.activatedRoute.queryParams.subscribe((params) => {
  //   if (params['user']) {
  //     this.userTypeId = params['user'];
  //   }
  //   if (!this.packageData) {
  //     this.initializeFlowBasedOnUserType(); // fallback only if not from SEMAK
  //   }
  // });
}

getPackageData(){
  this.packageApi.getPackageById(this.packageId).subscribe({
      next: (res) => {
        if (res?.status) {
          this.packageData = res.data;  // ✅ store API response in packageData
          this.currentStep = 2;
        } else {
          this.packageData = null;
          this.message.error('Kontrak tidak ditemui.');
        }
      },
      error: (err) => {
        console.error('Error fetching contract:', err);
        this.message.error(err?.error?.message || 'Ralat semasa memanggil API kontrak.');
      }
    });
}

getCancellationError(): string | undefined {
  const control = this.cancellationForm.get('cancellationReason');
  if (control?.invalid && control.touched) {
    if (control.errors?.['required']) {
      return 'Sila masukkan ulasan sebab pembatalan.';
    }
  }
  return undefined; // <-- changed from null
}



  initializeFlowBasedOnUserType() {
    if (!(this.role === 2 || this.role === 3)) {
      // Provider or Approver → skip search
      this.packageData = {
        contractNo: 'RTM/KL/2025/001',
        clientName: 'Media Kreatif Sdn.Bhd',
        clientCode: 'A-2345',
        mediaType: 'Radio',
        packageDocument: 'Pakejiklan.pdf',
        claimLetter: 'Surattuntutan.pdf',
        paymentProof: 'Resit.pdf',
        cancellationReason:
          'Pembatalan disebabkan oleh perubahan strategi pemasaran klien.',
      };
      this.currentStep = 2;
    }
  }

  // --- Client Methods (role = 2 or 3) ---

  searchContract() {
    const contractNo = this.cancellationForm.get('contractNumber')?.value;

    if (!contractNo) {
      return;
    }

    this.packageApi.getPackage(contractNo, this.userId).subscribe({
      next: (res) => {
        if (res?.status) {
          this.packageData = res.data;  // ✅ store API response in packageData
          this.currentStep = 2;
        } else {
          this.packageData = null;
          this.message.error('Kontrak tidak ditemui.');
        }
      },
      error: (err) => {
        this.packageData = null;
        console.error('Error fetching contract:', err);
        this.message.error(err?.error?.message || 'Ralat semasa memanggil API kontrak.');
      }
    });
  }


  proceedToReason() {
    this.currentStep = 3;
  }

  // submitCancellation() {
  //   this.cancellationReason =
  //     this.cancellationForm.get('cancellationReason')?.value;

  //   this.modal.confirm({
  //     nzTitle: 'Adakah anda pasti?',
  //     nzContent: 'Adakah anda pasti ingin batal pakej iklan ini ?',
  //     nzOkText: 'Ya',
  //     nzOkType: 'primary',
  //     nzOnOk: () => this.confirmCancellation(),
  //     nzCancelText: 'Tidak',
  //   });
  // }

  // confirmCancellation() {
  //   let resultType = 0;
  //   if (this.role === 2 || this.role === 3) resultType = 7; // ✅ Client
  //   else if (this.role === 4) resultType = 8; // ✅ Provider
  //   else if (this.role === 5) resultType = 9; // ✅ Approver

  //   console.log('Cancelling package from Client:', {
  //     contractNumber: this.contractNumber,
  //     reason: this.cancellationReason,
  //   });

  //   this.router.navigate(['/result/advertisement_material'], {
  //     queryParams: { resultType, advertisementId: this.advertisingId || null },
  //   });
  // }

  submitCancellation() {
  if (this.cancellationForm.invalid) {
    // Mark all controls as touched to trigger nzErrorTip
    this.cancellationForm.markAllAsTouched();
    //this.message.error('Sila isi semua maklumat yang diperlukan.');
    return;
  }
  this.cancellationReason = this.cancellationForm.get('cancellationReason')?.value;

  if (!this.cancellationReason || this.cancellationReason.trim() === '') {
    this.message.error('Sila isi ulasan sebab pembatalan.');
    return;
  }

  this.modal.confirm({
    nzTitle: 'Adakah anda pasti?',
    nzContent: 'Adakah anda pasti ingin batal pakej iklan ini?',
    nzOkText: 'Ya',
    nzOkType: 'primary',
    nzOnOk: () => this.confirmCancellation(),
    nzCancelText: 'Tidak',
  });
}

confirmCancellation() {
  let resultType = 0;
  if (this.role === 2 || this.role === 3) resultType = 7; // ✅ Client
  else if (this.role === 4) resultType = 8; // ✅ Provider
  else if (this.role === 5) resultType = 9; // ✅ Approver
  const payload = {
    ad_package_id: this.packageData?.id,
    client_cancellation_reason: this.cancellationReason,
  };

  console.log('Cancelling package:', payload);

  this.packageApi.submitCancellation(payload).subscribe({
    next: (res: any) => {
      if (res?.success) {
        
        this.message.success('Pembatalan berjaya dihantar.');
        this.router.navigate(['/result/advertisement_material'], {
          queryParams: { resultType, advertisementId: this.advertisingId || null },
        });
      } else {
        this.message.error(res.message || 'Pembatalan gagal.');
      }
    },
    error: (err: any) => {
      
      this.message.error(err?.error?.message || 'Ralat semasa menghantar pembatalan.');
    }
  });
}


  // --- Provider Methods (role = 4) ---

  submitToApprover() {
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hantar maklumat pembatalan pakej iklan ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => this.confirmSubmissionProviderAccept(),
      nzCancelText: 'Tidak',
    });
  }

  confirmSubmissionProviderAccept() {
    let resultType = '15';
    
    console.log('Submitting to Approver:', {
      contractNumber: this.packageData.contractNo,
    });

    const payload = {
      ad_package_id: this.packageId,
      ad_package_cancellation_id: this.packageData?.id,
    };

this.packageApi.providerApproveCancellation(payload).subscribe({
    next: (res) => {
      this.message.success(res?.message || 'Maklumat berjaya dihantar.');
      this.router.navigate(['/result/advertisement_material'], {
      queryParams: { resultType, advertisementId: this.advertisingId || null },
    });
    },
    error: (err: any) => {
      this.message.error(err?.error?.message ||  'Ralat semasa menghantar maklumat.');
      console.error(err);
    },
  });

    
  }

  // --- Approver Methods (role = 5) ---

  approveCancellation() {
    this.selectedStatus = 'agree';
    this.showApproverForm = true;
    this.cancellationForm.get('approverReason')?.setValue('');
  }

  // Approver clicks "Tidak Setuju"
  disapproveCancellation() {
    this.selectedStatus = 'disagree';
    this.showApproverForm = true;
    this.cancellationForm.get('approverReason')?.setValue('');
  }

  submitApproval() {
    if (this.cancellationForm.get('approverReason')?.valid) {
      this.modal.confirm({
        nzTitle: 'Adakah anda pasti?',
        nzContent:
          'Adakah anda pasti ingin hantar maklumat pembatalan pakej iklan ini ?',
        nzOkText: 'Ya',
        nzOkType: 'primary',
        nzOnOk: () => this.confirmApproval(),
        nzCancelText: 'Tidak',
      });
    }
  }

confirmApproval() {
  const reason = this.cancellationForm.get('approverReason')?.value;

  if (!this.selectedStatus) {
    this.message.error('Sila pilih Setuju atau Tidak Setuju terlebih dahulu.');
    return;
  }

  const payload = {
    reason: reason,
    ad_package_id: this.packageData.ad_package_id,
    checked: this.selectedStatus as 'agree' | 'disagree', // 👈 cast her
    user_id: null
  };

  // Call service instead of direct HTTP
  this.packageApi.approveCancellation(payload).subscribe({
    next: (res) => {
      this.message.success('Maklumat berjaya dihantar.');
      this.showApproverForm = false;
      this.cancellationForm.get('approverReason')?.reset();
      this.selectedStatus = null;
    },
    error: (err: any) => {
      this.message.error('Ralat semasa menghantar maklumat.');
      console.error(err);
    },
  });
}

  // --- Common ---
  goBack() {
    this.router.navigate(['/dashboard/credit_adjustment/cancellation']);
  }
}
