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
  clientsList = [
    { value: 'client1', label: 'Media Kreatif Sdn. Bhd' },
    { value: 'client2', label: 'Healthy Fit Sdn. Bhd' },
    { value: 'client3', label: 'D’bakery' },
    { value: 'client4', label: 'Mega Kreatif Sdn. Bhd' },
    { value: 'client5', label: 'Kementerian Komunikasi' },
  ];

  // Flow state management
  currentStep: number = 1;
  contractNumber: string = '';
  packageData: any = null;
  cancellationReason: string = '';

  // New properties for user-specific flows
  userTypeId: number = 1; // 1: Client, 2: Provider, 3: Approver
  showApproverForm: boolean = false;
  @Input() advertisingId!: string;
  
  
  // Steps configuration (we'll only use this for userTypeId 1)
  steps = [
    {
      title: 'Masukkan No. Kontrak',
      description: 'Cari pakej iklan',
    },
    {
      title: 'Maklumat Pakej',
      description: 'Semak maklumat pakej',
    },
    {
      title: 'Sebab Pembatalan',
      description: 'Nyatakan sebab pembatalan',
    },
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

    this.cancellationForm = this.fb.group({
      contractNumber: ['', Validators.required],
      cancellationReason: [''],
      approverReason: [''], // New field for the approver's reason
    });
  }

  ngOnInit(): void {
    // Determine the user type. In a real app, this would come from an authentication service.
    // For this example, let's mock it using a query parameter.
    // E.g., URL: /cancellation?user=2
    this.activatedRoute.queryParams.subscribe(params => {
      if (params['user']) {
        this.userTypeId = parseInt(params['user'], 10);
      }
      this.initializeFlowBasedOnUserType();
    });
  }

  initializeFlowBasedOnUserType() {
    if (this.userTypeId !== 1) {
      // For providers and approvers, we can mock the package data directly
      // as they don't need to search for it.
      this.packageData = {
        contractNo: 'RTM/KL/2025/001',
        clientName: 'Media Kreatif Sdn.Bhd',
        clientCode: 'A-2345',
        mediaType: 'Radio',
        packageDocument: 'Pakejiklan.pdf',
        claimLetter: 'Surattuntutan.pdf',
        paymentProof: 'Resit.pdf',
        cancellationReason: 'Pembatalan disebabkan oleh perubahan strategi pemasaran klien.' // Mocked reason from the client
      };
      // They skip steps 1 and 2 and go straight to the details
      this.currentStep = 2;
    }
  }

  // --- Methods for Client (userTypeId = 1) ---

  searchContract() {
    if (this.cancellationForm.get('contractNumber')?.valid) {
      this.contractNumber = this.cancellationForm.get('contractNumber')?.value;

      setTimeout(() => {
        this.packageData = {
          contractNo: this.contractNumber,
          clientName: 'Media Kreatif Sdn.Bhd',
          clientCode: 'A-2345',
          mediaType: 'Radio',
          packageDocument: 'Pakejiklan.pdf',
          claimLetter: 'Surattuntutan.pdf',
          paymentProof: 'Resit.pdf',
        };
        this.currentStep = 2;
      }, 500);
    }
  }

  proceedToReason() {
    this.currentStep = 3;
  }

  submitCancellation() {
    this.cancellationReason = this.cancellationForm.get('cancellationReason')?.value;

    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin batal pakej iklan ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => this.confirmCancellation(),
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Cancellation cancelled'),
    });
  }

  confirmCancellation() {
         let resultType = 0;
    if(this.userTypeId == 1)
      resultType = 7;
    else if(this.userTypeId == 2)
      resultType = 8;
    else if(this.userTypeId == 3)
      resultType = 9;
    console.log('Cancelling package from Client:', {
      contractNumber: this.contractNumber,
      reason: this.cancellationReason,
    });
    // This goes to the Provider for review (you might have a different result type here)
    this.router.navigate(['/result/advertisement_material'], {
          queryParams: { resultType, advertisementId: this.advertisingId || null },
        }).then(success => {
          console.log('Navigation success:', success);
          // Optionally, save form data to the server
          // this.advertising.saveAdvertisingDetails(this.verificationForm.value);
        }).catch(err => {
          console.error('Navigation error:', err);
        });
  }

  // --- Methods for Provider (userTypeId = 2) ---

  submitToApprover() {
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hantar maklumat pembatalan pakej iklan ini ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => this.confirmSubmission(),
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Submission to approver cancelled'),
    });
  }

  confirmSubmission() {
    let resultType = 0;
    if(this.userTypeId == 1)
      resultType = 7;
    else if(this.userTypeId == 2)
      resultType = 8;
    else if(this.userTypeId == 3)
      resultType = 9;

    console.log('Submitting to Approver:', {
      contractNumber: this.packageData.contractNo,
    });
    // Navigating to the success page
    this.router.navigate(['/result/advertisement_material'], {
          queryParams: { resultType, advertisementId: this.advertisingId || null },
        }).then(success => {
          console.log('Navigation success:', success);
          // Optionally, save form data to the server
          // this.advertising.saveAdvertisingDetails(this.verificationForm.value);
        }).catch(err => {
          console.error('Navigation error:', err);
        });
  }

  // --- Methods for Approver (userTypeId = 3) ---

  approveCancellation() {
    this.showApproverForm = true;
    this.cancellationForm.get('approverReason')?.setValidators([Validators.required]);
    this.cancellationForm.get('approverReason')?.updateValueAndValidity();
  }

  disapproveCancellation() {
    this.modal.confirm({
      nzTitle: 'Tolak Permohonan?',
      nzContent: 'Anda pasti ingin menolak permohonan pembatalan ini?',
      nzOkText: 'Ya, Tolak',
      nzOnOk: () => {
        console.log('Disapproving cancellation');
        // Handle disapproval logic, maybe navigate to a different result page
        this.router.navigate(['/result/advertisement_material']);
      },
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Disapproval cancelled'),
    });
  }

  submitApproval() {
    if (this.cancellationForm.get('approverReason')?.valid) {
      this.modal.confirm({
        nzTitle: 'Adakah anda pasti?',
        nzContent: 'Adakah anda pasti ingin hantar maklumat pembatalan pakej iklan ini ?',
        nzOkText: 'Ya',
        nzOkType: 'primary',
        nzOnOk: () => this.confirmApproval(),
        nzCancelText: 'Tidak',
        nzOnCancel: () => console.log('Approval cancelled'),
      });
    }
  }

  confirmApproval() {
     let resultType = 0;
    if(this.userTypeId == 1)
      resultType = 7;
    else if(this.userTypeId == 2)
      resultType = 8;
    else if(this.userTypeId == 3)
      resultType = 9;
    console.log('Approving cancellation:', {
      contractNumber: this.packageData.contractNo,
      clientReason: this.packageData.cancellationReason,
      approverReason: this.cancellationForm.get('approverReason')?.value,
    });
    // Final success, navigate to the result page
    this.router.navigate(['/result/advertisement_material'], {
          queryParams: { resultType, advertisementId: this.advertisingId || null },
        }).then(success => {
          console.log('Navigation success:', success);
          // Optionally, save form data to the server
          // this.advertising.saveAdvertisingDetails(this.verificationForm.value);
        }).catch(err => {
          console.error('Navigation error:', err);
        });
  }

  // Common method
  goBack() {
    this.router.navigate(['/dashboard/credit_adjustment/cancellation']);
  }
}