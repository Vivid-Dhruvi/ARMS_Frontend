import { Component } from '@angular/core';
import {
  ListTableComponent,
  TableHeader,
  TableProperties,
} from '../../../../components/list-table/list-table.component';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
    NzDescriptionsModule // Added the missing module
    ,
    NzTableComponent
],
  templateUrl: './package-cancellation.component.html',
  styleUrl: './package-cancellation.component.scss'
})
export class PackageCancellationComponent {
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
  
  // Steps configuration
  steps = [
    {
      title: 'Masukkan No. Kontrak',
      description: 'Cari pakej iklan'
    },
    {
      title: 'Maklumat Pakej',
      description: 'Semak maklumat pakej'
    },
    {
      title: 'Sebab Pembatalan',
      description: 'Nyatakan sebab pembatalan'
    }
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
      cancellationReason: ['']
    });
  }

  // ... (keep all existing properties and methods from your original component)

  // New methods for cancellation flow
  searchContract() {
    if (this.cancellationForm.get('contractNumber')?.valid) {
      this.contractNumber = this.cancellationForm.get('contractNumber')?.value;
      
      // Simulate API call to get package data
      // In a real app, you would call your service here
      setTimeout(() => {
        this.packageData = {
          contractNo: this.contractNumber,
          clientName: 'Media Kreatif Sdn.Bhd',
          clientCode: 'A-2345',
          mediaType: 'Radio',
          packageDocument: 'Pakejiklan.pdf',
          claimLetter: 'Surattuntutan.pdf',
          paymentProof: 'Resit.pdf'
        };
        this.currentStep = 2;
      }, 500);
    }
  }

  proceedToReason() {
    this.currentStep = 3;
  }

  goBack() {
      this.router.navigate(['/dashboard/credit_adjustment/cancellation']);
  }

  submitCancellation() {
    this.cancellationReason = this.cancellationForm.get('cancellationReason')?.value;
    
    // Show confirmation modal
    this.modal.confirm({
      nzTitle: 'Adakah anda pasti ingin membatalkan pakej ini?',
      nzContent: 'Tindakan ini tidak boleh dibuat ubah.',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOkDanger: true,
      nzOnOk: () => this.confirmCancellation(),
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Cancellation cancelled')
    });
  }

  confirmCancellation() {
    // In a real app, you would call your API service here
    console.log('Cancelling package:', {
      contractNumber: this.contractNumber,
      reason: this.cancellationReason
    });
    
    // Simulate API call
    setTimeout(() => {
      // Show success message and redirect
      this.modal.success({
        nzTitle: 'Permohonan pembatalan pakej telah dihantar',
        nzContent: 'No. rujukan: REF/' + new Date().getTime(),
        nzOnOk: () => this.router.navigate(['/dashboard/advertisement_package/listing'])
      });
    }, 1000);
  }

  // ... (keep all existing methods from your original component)
}