import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
    FormsModule,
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
export class RefundViewComponent {
  constructor(private modal: NzModalService, private router: Router) {}
  receiptData = {
    no: 'REST-2025',
    date: '16 Jul 2025',
    clientNo: 'A2345',
    clientName: 'Media Kreatif Sdn. Bhd',
    totalAmount: 'RM 5,000.00',
    remainingAmount: 'RM 205.00'
  };

  selectedAction: string = 'tuntutan'; 
  ulasan: string = '';
tableData = [
  { label: 'No. Resit', value: this.receiptData.no },
  { label: 'Tarikh Resit', value: this.receiptData.date },
  { label: 'No. Klien / Agensi', value: this.receiptData.clientNo },
  { label: 'Nama Klien / Agensi', value: this.receiptData.clientName },
  { label: 'Jumlah Resit Asal', value: this.receiptData.totalAmount },
  { label: 'Baki Resit', value: this.receiptData.remainingAmount, highlight: true },
];
  onSubmit(): void {
    const formData = {
      receiptData: this.receiptData,
      action: this.selectedAction,
      ulasan: this.ulasan
    };

    console.log('Form submitted:', formData);
    // Note: In a real application, file upload logic would be handled here.

      this.modal.confirm({
    nzTitle: 'Adakah anda pasti?',
    nzContent: 'Adakah anda pasti ingin hantar maklumat ini  ?',
    nzOkText: 'Ya',
    nzOkType: 'primary',
    nzOnOk: () => this.confirmSubmit(),
    nzCancelText: 'Tidak',
    nzOnCancel: () => console.log('Submission cancelled'),
  });
  }
confirmSubmit(): void {
  const formData = {
    receiptData: this.receiptData,
    action: this.selectedAction,
    ulasan: this.ulasan
  };

  console.log('Form submitted:', formData);

  // Navigate to the advertisement route
  this.router.navigate(['/result/advertisement_material'], {
    queryParams: { resultType: 10 } // you can adjust the resultType if needed
  }).then(success => {
    console.log('Navigation success:', success);
  }).catch(err => {
    console.error('Navigation error:', err);
  });
}
  onFileSelected(event: any, fileType: string): void {
    const file = event.target.files[0];
    if (file) {
      console.log(`Selected file for ${fileType}:`, file.name);
      // In a real app, you'd store the file object or its reference here
    }
  }
  beforeUpload(): boolean {
  return false; // prevents auto upload
}

}
