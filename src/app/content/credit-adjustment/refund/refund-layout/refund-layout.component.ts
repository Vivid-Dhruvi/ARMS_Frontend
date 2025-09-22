import { Component } from '@angular/core';
import { RefundComponent } from "../refund-list/refund-list.component";
import { CommonModule } from '@angular/common';
import { RefundList2Component } from "../refund-list-2/refund-list-2.component";
@Component({
  selector: 'app-refund-layout',
  standalone: true,
  imports: [RefundComponent, CommonModule, RefundList2Component],
  templateUrl: './refund-layout.component.html',
  styleUrl: './refund-layout.component.scss'
})
export class RefundLayoutComponent {
  user_type = "client";
}
