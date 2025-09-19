import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { RouterModule } from '@angular/router';

import { GovAgencyComponent } from './gov-agency/gov-agency.component';
import { PrivateCompanyComponent } from './private-company/private-company.component';
import { IndividualComponent } from './individual/individual.component';
import { CommissioningAgencyComponent } from './commissioning-agency/commissioning-agency.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NzIconModule,
    NzButtonModule,
    NzCheckboxModule,
    NzFormModule,
    NzInputModule,
    NzRadioModule,
    FormsModule,
    CommonModule,
    GovAgencyComponent,
    PrivateCompanyComponent,
    IndividualComponent,
    CommissioningAgencyComponent,
    NzBreadCrumbModule,
    RouterModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit{
  radioValue = 'commissioning';
  submitted: boolean = false

  ngOnInit(): void {
      console.log("submitted", this.submitted)
  }

  handleSubmitted($event:boolean){
    this.submitted = $event
  }
}
