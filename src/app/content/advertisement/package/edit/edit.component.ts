import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzImageModule, NzImageService } from 'ng-zorro-antd/image';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { UsersApiService } from '../../../../services/usersApi/users-api.service';
import { NzTableModule } from 'ng-zorro-antd/table';
import { PackageApiService } from '../../../../services/packageApi/package-api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [
    CommonModule,
    NzFormModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzModalModule,
    NzIconModule,
    NzInputModule,
    NzGridModule,
    NzImageModule,
    NzDescriptionsModule,
    // NzDescriptionsItemComponent,
    NzUploadModule,
    NzSelectModule,
    NzTableModule,
    NzInputNumberModule
  ],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss'
})
export class EditComponent implements OnInit{

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private image: NzImageService,
    private message: NzMessageService,
    private http: HttpClient,
    private router: Router,
    private packages: PackageApiService
  ){}

  @Input() roleId: any = localStorage.getItem('user_role'); // 1: Admin, 2: Client, 3: Staff
  @Input() formData: any;
  @Input() packageForm!: FormGroup;

  formatterRinggit = (value: number): string => `RM ${value}`;
  parserRinggit = (value: string): string => value.replace('RM ', '');
  packageStatus: any;


  ngOnInit(): void {
    this.packageForm = this.fb.group({
      contractNo: [null],
      clientName: [null],
      clientCode: [null],
      mediaType: [null],
      itemDescription: [null],
      itemAmount: [{value: 0, disabled: false}, Validators.required],
      roundingAmount: [{value: 0, disabled: false}, Validators.required],
      totalAmount: [{value: 0, disabled: true}, Validators.required],
      packageDocumentName: [null],
      packageDocumentUrl: [null],
      packageDocumentSize: [null],
      packageDocumentMimeType: [null],
      picName: [null, Validators.required],
      picPhone: [null, Validators.required],
      remark: [null],
    });
    console.log('packageForm', this.packageForm)
    // Load initial data

    this.getPackageData()


    this.packageForm.get('itemAmount')?.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged()
    )
    .subscribe(value => {
      let itemAmount = this.packageForm.get('itemAmount')?.value;
      let roundingAmount = this.packageForm.get('roundingAmount')?.value;

      this.packageForm.patchValue({
        totalAmount: (Number(itemAmount) + Number(roundingAmount)).toFixed(2)
      }, { emitEvent: false });
    });

    this.packageForm.get('roundingAmount')?.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged()
    )
    .subscribe(value => {
      let itemAmount = this.packageForm.get('itemAmount')?.value;
      let roundingAmount = this.packageForm.get('roundingAmount')?.value;

      this.packageForm.patchValue({
        totalAmount: (Number(itemAmount) + Number(roundingAmount)).toFixed(2)
      }, { emitEvent: false });
    });
  }

  getPackageData(){
    console.log('getPackageData')
    this.packages.getPackageDataDummy().subscribe((res)=>{
      this.formData = {
        contractNo: res.contractNo,
        clientName: res.clientName,
        clientCode: res.clientCode,
        mediaType: res.mediaType,
        itemDescription: res.itemDescription,
        itemAmount: res.itemAmount,
        roundingAmount: res.roundingAmount,
        totalAmount: res.totalAmount,
        packageDocumentName: res.packageDocument.name,
        packageDocumentUrl: res.packageDocument.url,
        packageDocumentSize: res.packageDocument.size,
        packageDocumentMimeType: res.packageDocument.mimeType,
        picName: res.picName,
        picPhone: res.picPhone,
        remark: res.remark,
      };

      this.packageForm.patchValue(this.formData);

    })
    console.log('formData', this.formData)
  }

  onSubmit(type: any){
    console.log('onSubmit', this.packageForm.value)

    this.packageStatus = type;
    if(this.packageStatus == 'approve'){
      this.modal.confirm({
        nzTitle: '<b>Adakah anda pasti?</b>',
        nzContent: 'Adakah anda pasti ingin bersetuju dengan pakej iklan ini ?',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14' } });
        },
      });
    } else if(this.packageStatus == 'rejected'){
      this.modal.confirm({
        nzTitle: '<b>Adakah anda pasti?</b>',
        nzContent: 'Adakah anda pasti ingin tolak pakej iklan ini ?',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14' } });
        },
      });
    } else if(this.packageStatus == 'draft'){
      this.modal.confirm({
        nzTitle: '<b>Adakah anda pasti?</b>',
        nzContent: 'Adakah anda pasti ingin jana surat tuntutan untuk maklumat pakej ini ?',
        nzOkText: 'Ya',
        nzCancelText: 'Tidak',
        nzOnOk: () => {
          this.router.navigate(['/result/commissioning'], { queryParams: { resultType: '14' } });
        },
      });
    }
  }
}
