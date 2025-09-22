import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-refund-view',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzRadioModule,
    NzTableModule,
    NzInputModule,
    NzUploadModule,
    NzFormModule,
    NzModalModule
  ],
  templateUrl: './refund-view.component.html',
  styleUrls: ['./refund-view.component.scss']
})
export class RefundViewComponent implements OnInit {
  form!: FormGroup;

  receiptData = {
    no: 'REST-2025',
    date: '16 Jul 2025',
    clientNo: 'A2345',
    clientName: 'Media Kreatif Sdn. Bhd',
    totalAmount: 'RM 5,000.00',
    remainingAmount: 'RM 205.00'
  };

  userTypeId: any = '2'; // Can be 1 or 2

  tableData = [
    { label: 'No. Resit', value: this.receiptData.no },
    { label: 'Tarikh Resit', value: this.receiptData.date },
    { label: 'No. Klien / Agensi', value: this.receiptData.clientNo },
    { label: 'Nama Klien / Agensi', value: this.receiptData.clientName },
    { label: 'Jumlah Resit Asal', value: this.receiptData.totalAmount },
    { label: 'Baki Resit', value: this.receiptData.remainingAmount, highlight: true },
  ];
  invoiceData = [
    {
      no: 1,
      invoisNo: 'RD-12500',
      tarikh: '01 Jul 2025',
      bulanSiaran: 'Jul 2025',
      saluran: 'AI FM',
      tunggakan: 'RM 1,395.00',
      komisen: 'RM 75.00',
      sst: 'RM 40.00',
      jumlahBersih: 'RM 1,395.00'
    },
    {
      no: 2,
      invoisNo: 'RD-12501',
      tarikh: '30 Jun 2025',
      bulanSiaran: 'Jul 2025',
      saluran: 'KLASIK FM',
      tunggakan: 'RM 3,400.00',
      komisen: 'RM 600.00',
      sst: 'RM 0.00',
      jumlahBersih: 'RM 3,400.00'
    }
  ];
  constructor(private fb: FormBuilder, private modal: NzModalService, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      selectedAction: ['tuntutan'],
      ulasan: [''],
      ulasanPelulus: [''],
      ulasanBPP: ['']
    });
  }

  onFileSelected(event: any, fileType: string): void {
    const file = event.target.files[0];
    if (file) {
      console.log(`Selected file for ${fileType}:`, file.name);
    }
  }

  beforeUpload(): boolean {
    return false; // prevents auto upload
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formData = {
      receiptData: this.receiptData,
      action: this.form.get('selectedAction')?.value,
      ulasan: this.form.get('ulasan')?.value,
      ulasanPelulus: this.form.get('ulasanPelulus')?.value,
      ulasanBPP: this.form.get('ulasanBPP')?.value
    };

    console.log('Form submitted:', formData);

    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hantar maklumat ini  ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => this.confirmSubmit(formData),
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Submission cancelled')
    });
  }

  confirmSubmit(formData: any): void {
    let resultType;
    if(this.userTypeId == 1){
      resultType = 10;
    }
    else if (this.userTypeId == 2){
      resultType = 11;
    }else if (this.userTypeId == 3){
      resultType = 12;
    }
    console.log('Form confirmed:', formData);
    this.router.navigate(['/result/advertisement_material'], {
      queryParams: { resultType: 10 }
    }).then(success => console.log('Navigation success:', success))
      .catch(err => console.error('Navigation error:', err));
  }

    onSubmitReview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formData = {
      receiptData: this.receiptData,
      action: this.form.get('selectedAction')?.value,
      ulasan: this.form.get('ulasan')?.value,
      ulasanPelulus: this.form.get('ulasanPelulus')?.value,
      ulasanBPP: this.form.get('ulasanBPP')?.value
    };

    console.log('Form submitted:', formData);

    this.modal.confirm({
      nzTitle: 'Adakah anda pasti?',
      nzContent: 'Adakah anda pasti ingin hantar maklumat ini  ?',
      nzOkText: 'Ya',
      nzOkType: 'primary',
      nzOnOk: () => this.confirmSubmit(formData),
      nzCancelText: 'Tidak',
      nzOnCancel: () => console.log('Submission cancelled')
    });
  }

  confirmSubmitReview(formData: any): void {
    let resultType;
    if (this.userTypeId == '3'){
      resultType = 13;
    }
    console.log('Form confirmed:', formData);
    this.router.navigate(['/result/advertisement_material'], {
      queryParams: { resultType: 10 }
    }).then(success => console.log('Navigation success:', success))
      .catch(err => console.error('Navigation error:', err));
  }
}
