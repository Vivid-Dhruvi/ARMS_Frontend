import { Component } from '@angular/core';
import { RefundComponent } from "../refund-list/refund-list.component";
import { CommonModule } from '@angular/common';
import { RefundList2Component } from "../refund-list-provider/refund-list-provider.component";
import { RefundListApproverComponent } from "../refund-list-approver/refund-list-approver.component";
@Component({
  selector: 'app-refund-layout',
  standalone: true,
  imports: [RefundComponent, CommonModule, RefundList2Component, RefundListApproverComponent],
  templateUrl: './refund-layout.component.html',
  styleUrl: './refund-layout.component.scss'
})
export class RefundLayoutComponent {
  user_type = "3";
}
