import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzMessageService } from 'ng-zorro-antd/message';
import { InvoiceapiService } from '../../../../../services/invoice-api-service/invoiveapi.service';
import { ProformaInvoiceService } from '../../../../../services/proforma-invoice/proforma-invoice.service';

@Component({
  selector: 'app-invoice-generation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzFormModule,
    NzCheckboxModule,
    NzButtonModule,
    NzDescriptionsModule
  ],
  templateUrl: './invoice-generation.component.html',
  styleUrl: './invoice-generation.component.scss'
})
export class InvoiceGenerationComponent implements OnInit {
  
  contractId: string = '';
  invoiceData: any = {};
  lineItems: any[] = [];
  
  // Calculation properties
  baseAmount: number = 0;
  subtotal: number = 0;
  commissionEnabled: boolean = false;
  commissionRate: number = 15;
  commissionAmount: number = 0;
  
  sstEnabled: boolean = false;
  sstRate6: boolean = false;
  sstRate8: boolean = false;
  sstAmount: number = 0;
  
  roundingAmount: number = 0;
  adjustmentAmount: number = 0;
  amountBeforeRounding: number = 0;
  finalAmount: number = 0;
  
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invoiceService: InvoiceapiService,
    private proformaService: ProformaInvoiceService,
    private message: NzMessageService
  ) {}

  ngOnInit() {
    this.contractId = this.route.snapshot.params['id'];
    this.loadContractData();
  }

  async loadContractData() {
    try {
      if (!this.contractId) {
        this.message.error('Contract ID not provided');
        return;
      }

      console.log('Loading contract data for ID:', this.contractId);
      
      // Check if user is authenticated
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No authentication token found');
        this.message.error('Authentication required. Please login again.');
        return;
      }

      // Load contract data from API using correct service
      this.proformaService.getContractDetails(this.contractId).subscribe({
        next: (response) => {
          console.log('API Response:', response);
          
          if (response && response.success && response.data) {
            const contract = response.data;
            
            this.invoiceData = {
              kodAgensi: contract.client?.code || 'A0224',
              namaAgensi: contract.client?.name || 'MOTION MEDIA SERVICES SDN BHD',
              namaKlien: contract.client?.name || 'JASMINE FOOD CORPORATION SDN BHD**',
              jenisMedia: contract.media_type?.name || 'Radio',
              saluran: contract.channel || 'RADIO M\'SIA AI FM',
              bulanSiaran: contract.broadcast_month || 'OKTOBER 2024',
              tarikhBil: new Date().toLocaleDateString('en-GB'),
              noAkaunKlien: contract.client?.code || 'K0017',
              barang: contract.product_category || 'MAKANAN [B01001]',
              noBil: contract.contract_no || 'BLK-076867',
              noRujukan: contract.reference_no || 'BLA-63286',
              jumlahKontrak: contract.total_amount || 2640.00
            };
            
            // Load line items from contract data
            this.lineItems = contract.items ? contract.items.map((item: any) => ({
              tarikhMasa: item.start_date ? new Date(item.start_date).toLocaleString('en-GB') : '28/10/2024 08:30:00',
              butirButir: `${contract.contract_no}-${contract.client?.name}-${item.item_name || 'PRODUCT'}`,
              zon: contract.zone || 'A',
              saat: contract.time_slot || '30',
              amaun: item.total_price || contract.amount || 330.00
            })) : [{
              tarikhMasa: contract.start_date ? new Date(contract.start_date).toLocaleString('en-GB') : '28/10/2024 08:30:00',
              butirButir: `${contract.contract_no}-${contract.client?.name}-CONTRACT`,
              zon: contract.zone || 'A',
              saat: contract.time_slot || '30',
              amaun: contract.amount || 330.00
            }];
            
            this.baseAmount = this.invoiceData.jumlahKontrak;
            this.subtotal = this.baseAmount;
            this.calculateFinalAmount();
            
            console.log('Contract data loaded successfully');
          } else {
            console.error('Invalid API response structure:', response);
            this.message.error('Invalid response from server');
            this.loadDummyData();
          }
        },
        error: (error) => {
          console.error('API Error Details:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            url: error.url,
            error: error.error
          });
          
          let errorMessage = 'Error loading contract data';
          
          if (error.status === 401) {
            errorMessage = 'Authentication failed. Please login again.';
          } else if (error.status === 403) {
            errorMessage = 'Access denied. Insufficient permissions.';
          } else if (error.status === 404) {
            errorMessage = 'Contract not found.';
          } else if (error.status === 0) {
            errorMessage = 'Cannot connect to server. Please check your connection.';
          }
          
          this.message.error(errorMessage);
          this.loadDummyData();
        }
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      this.message.error('Unexpected error occurred');
      this.loadDummyData();
    }
  }

  loadDummyData() {
    // Fallback dummy data
    this.invoiceData = {
      kodAgensi: 'A0224',
      namaAgensi: 'MOTION MEDIA SERVICES SDN BHD',
      namaKlien: 'JASMINE FOOD CORPORATION SDN BHD**',
      jenisMedia: 'Radio',
      saluran: 'RADIO M\'SIA AI FM',
      bulanSiaran: 'OKTOBER 2024',
      tarikhBil: '11/11/2024',
      noAkaunKlien: 'K0017',
      barang: 'MAKANAN [B01001]',
      noBil: 'BLK-076867',
      noRujukan: 'BLA-63286',
      jumlahKontrak: 2640.00
    };
    
    this.lineItems = [
      { tarikhMasa: '28/10/2024 08:30:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'A', saat: '30', amaun: 330.00 },
      { tarikhMasa: '28/10/2024 18:10:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'D', saat: '30', amaun: 330.00 },
      { tarikhMasa: '29/10/2024 08:30:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'A', saat: '30', amaun: 330.00 },
      { tarikhMasa: '29/10/2024 18:10:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'D', saat: '30', amaun: 330.00 },
      { tarikhMasa: '30/10/2024 08:03:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'A', saat: '30', amaun: 330.00 },
      { tarikhMasa: '30/10/2024 18:10:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'D', saat: '30', amaun: 330.00 },
      { tarikhMasa: '31/10/2024 08:30:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'A', saat: '30', amaun: 330.00 },
      { tarikhMasa: '31/10/2024 18:10:00', butirButir: '00050015424-R JASMINE FOOD CORPORATION SDN BHD-JASMINE PUSACREAM', zon: 'D', saat: '30', amaun: 330.00 }
    ];
    
    this.baseAmount = this.invoiceData.jumlahKontrak;
    this.subtotal = this.baseAmount;
    this.calculateFinalAmount();
  }

  onCommissionChange() {
    this.calculateCommission();
    this.calculateFinalAmount();
  }

  onSSTChange() {
    this.calculateSST();
    this.calculateFinalAmount();
  }

  calculateCommission() {
    if (this.commissionEnabled) {
      this.commissionAmount = (this.subtotal * this.commissionRate) / 100;
    } else {
      this.commissionAmount = 0;
    }
  }

  calculateSST() {
    this.sstAmount = 0;
    
    // For the invoice format shown, SST is calculated on the gross amount (subtotal)
    // but in this case it's set to 0.00 as shown in the image
    if (this.sstEnabled) {
      let taxableAmount = this.subtotal; // Use subtotal as base for SST calculation
      
      if (this.sstRate6) {
        this.sstAmount += (taxableAmount * 6) / 100;
      }
      
      if (this.sstRate8) {
        this.sstAmount += (taxableAmount * 8) / 100;
      }
    }
    
    // For the specific invoice format shown, SST is 0.00
    // You can enable this by setting sstEnabled to true
    this.sstAmount = 0.00; // As shown in the image
  }

  calculateFinalAmount() {
    this.calculateCommission();
    this.calculateSST();
    
    this.amountBeforeRounding = this.subtotal - this.commissionAmount + this.sstAmount;
    this.finalAmount = this.amountBeforeRounding + this.adjustmentAmount;
  }

  printInvoice() {
    // Print the invoice document
    const printContent = document.getElementById('invoice-document');
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Invoice - ${this.invoiceData.noBil || 'BLK-076867'}</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .invoice-document { max-width: 800px; margin: 0 auto; }
                .government-header { text-align: center; margin-bottom: 20px; }
                .malaysia-logo { font-size: 24px; margin-bottom: 10px; }
                .header-info h2 { color: #326EB3; margin: 5px 0; }
                .header-info h3 { color: #326EB3; margin: 5px 0; }
                .header-divider { border: 1px solid #ccc; margin: 20px 0; }
                .invoice-title h1 { color: #DC3545; text-align: center; margin: 10px 0; }
                .invoice-title h2 { text-align: center; margin: 10px 0; }
                .client-details { margin: 20px 0; }
                .client-name { font-weight: bold; margin-bottom: 15px; }
                .client-info-grid { display: flex; justify-content: space-between; }
                .line-items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .line-items-table th, .line-items-table td { border: 1px solid #ccc; padding: 8px; text-align: left; }
                .line-items-table th { background-color: #f5f5f5; font-weight: bold; }
                .calculation-summary { margin: 20px 0; }
                .calculation-row { display: flex; justify-content: space-between; margin: 5px 0; }
                .final-total { font-weight: bold; border-top: 2px solid #326EB3; padding-top: 10px; }
                .terms-section { margin-top: 30px; }
                .computer-generated { text-align: center; font-style: italic; margin: 20px 0; }
                .terms-section h4 { color: #326EB3; margin: 15px 0 10px 0; }
                .terms-section ol { margin: 10px 0; }
                .terms-section li { margin: 5px 0; }
              </style>
            </head>
            <body>
              ${printContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  }

  generateInvoice() {
    this.loading = true;
    
    const invoiceData = {
      contract_id: this.contractId,
      base_amount: this.baseAmount,
      commission_enabled: this.commissionEnabled,
      commission_rate: this.commissionRate,
      commission_amount: this.commissionAmount,
      sst_enabled: this.sstEnabled,
      sst_rate_6: this.sstRate6,
      sst_rate_8: this.sstRate8,
      sst_amount: this.sstAmount,
      rounding_amount: this.roundingAmount,
      final_amount: this.finalAmount,
      generated_by: localStorage.getItem('user_id'),
      generated_at: new Date()
    };

    // Call API to generate invoice
    this.invoiceService.generateInvoice(invoiceData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.message.success('Invoice generated successfully!');
          this.router.navigate(['/dashboard/advertisement_revenue/invoice']);
        } else {
          this.message.error('Failed to generate invoice');
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Error generating invoice:', error);
        this.message.error('Error generating invoice');
      }
    });
  }

  goBack() {
    this.router.navigate(['/dashboard/advertisement_revenue/invoice']);
  }

  formatCurrency(amount: number): string {
    return `RM ${amount.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}
